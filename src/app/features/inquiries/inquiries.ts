import { Component, computed, effect, inject, linkedSignal, signal, untracked } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  ActivatedRoute,
  RouterLink,
  convertToParamMap
} from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  ArrowUpRight,
  Building2,
  ChevronRight,
  CheckCircle,
  LucideAngularModule
} from 'lucide-angular';

import type {
  LeadContactMethod,
  LeadDraft,
  LeadValidationField,
  LeadValidationIssue
} from '../../core/models/lead.model';
import type { ResidenceType, TransactionType } from '../../core/models/pricing.model';
import { LEAD_CONTACT_OPTIONS, LEAD_LIMITS } from '../../core/constants/lead.constants';
import { RESIDENCE_TYPE_LABELS, TRANSACTION_LABELS } from '../../core/constants/pricing.constants';
import { DEMO_IMAGES } from '../../core/constants/demo-images.constants';
import { LeadContextService } from '../../core/services/lead-context';
import { PricingCatalogue } from '../../core/services/pricing-catalogue';
import { ResidenceCatalogue } from '../../core/services/residence-catalogue';
import { canEnquire, formatResidencePrice, getAvailabilityLabel } from '../../core/utils/pricing.utils';
import { matchingInquiryOffers, offerInquiryParams } from '../../core/utils/inquiry-navigation.utils';
import { validateLeadDraft } from '../../core/utils/lead-validation.utils';

const previewCovers: Readonly<Record<ResidenceType, string>> = {
  studio: DEMO_IMAGES.residences.studio.cover,
  'one-bedroom': DEMO_IMAGES.residences.oneBedroom.cover,
  'two-bedroom': DEMO_IMAGES.residences.twoBedroom.cover,
  'three-bedroom': DEMO_IMAGES.residences.threeBedroom.cover
};

import { LeadSubmissionFlow } from '../../core/services/lead-submission-flow';
import { sameLeadFormValue } from '../../core/utils/lead-submission.utils';
import { LeadSubmissionPanel } from '../../shared/components/lead-submission-panel/lead-submission-panel';

@Component({
  selector: 'app-inquiries',
  standalone: true,
  providers: [LeadSubmissionFlow],
  imports: [RouterLink, ReactiveFormsModule, LucideAngularModule, LeadSubmissionPanel],
  templateUrl: './inquiries.html',
  styleUrl: './inquiries.scss'
})
export class Inquiries {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder).nonNullable;
  readonly submission = inject(LeadSubmissionFlow);
  private readonly leadContext = inject(LeadContextService);
  private readonly catalogue = inject(PricingCatalogue);
  private readonly residences = inject(ResidenceCatalogue);

  readonly ArrowUpRight = ArrowUpRight;
  readonly Building2 = Building2;
  readonly ChevronRight = ChevronRight;
  readonly CheckCircle = CheckCircle;
  readonly limits = LEAD_LIMITS;
  readonly contactOptions = LEAD_CONTACT_OPTIONS;

  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap
  });

  readonly resolution = computed(() =>
    this.leadContext.resolve('inquiries', this.params())
  );

  readonly context = computed(() => this.resolution().context);

  readonly selectedOffer = computed(() => {
    const id = this.context().offerId;
    return id ? this.catalogue.getOfferById(id) ?? null : null;
  });

  readonly selectedPrice = computed(() => {
    const offer = this.selectedOffer();
    return offer ? formatResidencePrice(offer.price) : '';
  });

  readonly selectedAvailability = computed(() => {
    const offer = this.selectedOffer();
    return offer ? getAvailabilityLabel(offer.availability.status) : '';
  });

  readonly selectedTransaction = computed(() => {
    const offer = this.selectedOffer();
    return offer ? TRANSACTION_LABELS[offer.transactionType] : '';
  });

  readonly residenceOptions = computed(() => {
    const options = new Map<string, string>();

    for (const residence of this.residences.residences()) {
      options.set(residence.id, residence.name);
    }

    // Include commercial categories without corresponding residence designs.
    for (const offer of this.catalogue.offers()) {
      if ((!offer.residenceId || !options.has(offer.residenceId)) &&
          !options.has(offer.residenceType)) {
        options.set(offer.residenceType, RESIDENCE_TYPE_LABELS[offer.residenceType]);
      }
    }

    return Array.from(options, ([value, label]) => ({ value, label }));
  });

  readonly form = this.fb.group({
    residence: this.context().residenceId ?? this.context().residenceType ?? '',
    transaction: this.fb.control<'' | TransactionType>(
      this.context().transactionType ?? ''
    ),
    fullName: '',
    email: '',
    phone: '',
    preferredMethod: this.fb.control<LeadContactMethod>('email'),
    message: '',
    consentToContact: false
  });

  private readonly preference = signal({
    residence: this.form.controls.residence.value,
    transaction: this.form.controls.transaction.value
  });

  /** A pinned offer wins; otherwise the currently edited preferences drive the panel. */
  readonly preferenceContext = computed(() => {
    const context = this.context();
    if (context.offerId) {
      return context;
    }

    const preference = this.preference();
    return this.leadContext.resolve('inquiries', convertToParamMap({
      enquiry: context.intent === 'pricing' ? 'pricing' : 'availability',
      residence: preference.residence || null,
      transaction: preference.transaction || null
    })).context;
  });

  readonly matchingOffers = computed(() =>
    matchingInquiryOffers(this.preferenceContext(), this.catalogue.offers(), this.catalogue.previewMode)
      .map(offer => ({
        offer,
        price: formatResidencePrice(offer.price),
        availability: getAvailabilityLabel(offer.availability.status),
        transaction: TRANSACTION_LABELS[offer.transactionType],
        canEnquire: canEnquire(offer),
        queryParams: offerInquiryParams(offer)
      }))
  );

  readonly preferenceLabel = computed(() => {
    const context = this.preferenceContext();
    const design = this.selectedResidence();
    return design?.name ?? (context.residenceType ? RESIDENCE_TYPE_LABELS[context.residenceType] : '');
  });

  readonly selectedResidence = computed(() => {
    const id = this.preferenceContext().residenceId;
    return id ? this.residences.getResidenceById(id) : undefined;
  });

  readonly selectedImage = computed(() => {
    const residence = this.selectedResidence();
    const context = this.preferenceContext();
    return residence?.image ||
      (context.isPreview && context.residenceType
        ? previewCovers[context.residenceType] : '');
  });

  readonly imageFailed = linkedSignal(() => {
    this.selectedImage();
    return false;
  });

  readonly issues = signal<readonly LeadValidationIssue[]>([]);
  readonly attempted = signal(false);
  readonly reviewed = signal(false);

  private formSnapshot = this.form.getRawValue();

  private syncFormState(): boolean {
    const next = this.form.getRawValue();
    if (sameLeadFormValue(this.formSnapshot, next)) return false;
    this.formSnapshot = next;
    return true;
  }

  constructor() {
    // Reinitialize preference fields when the selected route context changes.
    // Keep personal form fields in memory while switching offers.
    effect(() => {
      const context = this.context();
      this.form.patchValue({
        residence: context.residenceId ?? context.residenceType ?? '',
        transaction: context.transactionType ?? ''
      }, { emitEvent: false });
      untracked(() => {
        this.syncPreference();
        this.syncFormState();
        this.submission.reset();
      });
      this.attempted.set(false);
      this.issues.set([]);
      this.reviewed.set(false);
    });

    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (!this.syncFormState()) return;
      this.submission.reset();
      this.syncPreference();
      this.reviewed.set(false);
      if (this.attempted()) {
        this.issues.set(validateLeadDraft(this.createDraft()).issues);
      }
    });
  }

  fieldError(field: LeadValidationField): string | null {
    return this.issues().find(issue => issue.field === field)?.message ?? null;
  }

  onImageError(): void {
    this.imageFailed.set(true);
  }

  private syncPreference(): void {
    const residence = this.form.controls.residence.value;
    const transaction = this.form.controls.transaction.value;
    this.preference.update(current =>
      current.residence === residence && current.transaction === transaction
        ? current : { residence, transaction }
    );
  }

  private createDraft(): LeadDraft {
    const value = this.form.getRawValue();
    const context = this.preferenceContext();

    return {
      context,
      contact: {
        fullName: value.fullName.trim(),
        email: value.email.trim(),
        phone: value.phone.trim(),
        preferredMethod: value.preferredMethod
      },
      message: value.message.trim(),
      consentToContact: value.consentToContact
    };
  }

  onReview(): void {
    if (this.submission.busy() || this.submission.completed()) return;
    this.attempted.set(true);
    const result = validateLeadDraft(this.createDraft());
    this.issues.set(result.issues);

    this.reviewed.set(result.valid);
  }

  onSubmit(): void {
    if (!this.reviewed() || this.submission.busy() || this.submission.completed()) return;
    this.syncPreference();
    const draft = this.createDraft();
    const result = validateLeadDraft(draft);
    this.issues.set(result.issues);
    this.reviewed.set(result.valid);
    if (result.valid) this.submission.submit(draft);
  }

  resetDetails(): void {
    if (this.submission.busy()) return;
    this.submission.reset();

    const context = this.context();
    this.form.reset({
      residence: context.residenceId ?? context.residenceType ?? '',
      transaction: context.transactionType ?? '',
      fullName: '',
      email: '',
      phone: '',
      preferredMethod: 'email',
      message: '',
      consentToContact: false
    }, { emitEvent: false });

    this.syncPreference();
    this.syncFormState();
    this.attempted.set(false);
    this.issues.set([]);
    this.reviewed.set(false);
  }
}
