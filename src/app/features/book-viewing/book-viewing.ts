import {
  afterNextRender, Component, computed, effect, inject, linkedSignal, signal, untracked
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink, convertToParamMap } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  ArrowUpRight, Building2, CalendarDays, CheckCircle, ChevronRight,
  Clock, LucideAngularModule, MapPin
} from 'lucide-angular';

import { PROPERTY_CONFIG } from '../../core/config/property.config';
import { DEMO_IMAGES } from '../../core/constants/demo-images.constants';
import { LEAD_CONTACT_OPTIONS, LEAD_LIMITS, VIEWING_TIME_OPTIONS } from '../../core/constants/lead.constants';
import { RESIDENCE_TYPE_LABELS } from '../../core/constants/pricing.constants';
import type {
  LeadContactMethod, LeadDraft, LeadValidationField, LeadValidationIssue, ViewingTimePreference
} from '../../core/models/lead.model';
import type { ResidenceType, TransactionType } from '../../core/models/pricing.model';
import { LeadContextService } from '../../core/services/lead-context';
import { PricingCatalogue } from '../../core/services/pricing-catalogue';
import { ResidenceCatalogue } from '../../core/services/residence-catalogue';
import { validateLeadDraft } from '../../core/utils/lead-validation.utils';
import {
  localCalendarDate, viewingDateLabel, viewingResidenceOptions, viewingRoutePreferences
} from '../../core/utils/viewing-request.utils';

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
  selector: 'app-book-viewing',
  standalone: true,
  providers: [LeadSubmissionFlow],
  imports: [ReactiveFormsModule, RouterLink, LucideAngularModule, LeadSubmissionPanel],
  templateUrl: './book-viewing.html',
  styleUrl: './book-viewing.scss'
})
export class BookViewing {
  private readonly route = inject(ActivatedRoute);
  private readonly fb = inject(FormBuilder).nonNullable;
  readonly submission = inject(LeadSubmissionFlow);
  private readonly leadContext = inject(LeadContextService);
  private readonly catalogue = inject(PricingCatalogue);
  private readonly residences = inject(ResidenceCatalogue);

  readonly property = PROPERTY_CONFIG;
  readonly limits = LEAD_LIMITS;
  readonly contactOptions = LEAD_CONTACT_OPTIONS;
  readonly timeOptions = VIEWING_TIME_OPTIONS;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Building2 = Building2;
  readonly CalendarDays = CalendarDays;
  readonly CheckCircle = CheckCircle;
  readonly ChevronRight = ChevronRight;
  readonly Clock = Clock;
  readonly MapPin = MapPin;

  // Start empty on the server and during hydration; populate the visitor's
  // local calendar date after the first browser render.
  readonly minDate = signal('');
  readonly issues = signal<readonly LeadValidationIssue[]>([]);
  readonly attempted = signal(false);
  readonly reviewed = signal(false);

  private readonly params = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap
  });

  readonly resolution = computed(() => this.leadContext.resolve('book-viewing', this.params()));
  readonly residenceOptions = computed(() =>
    viewingResidenceOptions(
      this.residences.residences(), this.catalogue.offers(),
      RESIDENCE_TYPE_LABELS, this.catalogue.previewMode
    )
  );

  private readonly initialPreference = computed(() =>
    viewingRoutePreferences(this.resolution().context, this.residenceOptions())
  );

  readonly form = this.fb.group({
    residence: this.initialPreference().residence,
    transaction: this.fb.control<'' | TransactionType>(this.initialPreference().transaction),
    preferredDate: '',
    preferredTime: this.fb.control<ViewingTimePreference>('flexible'),
    fullName: '',
    email: '',
    phone: '',
    preferredMethod: this.fb.control<LeadContactMethod>('email'),
    message: '',
    consentToContact: false
  });

  private readonly values = signal(this.form.getRawValue());
  readonly formValue = this.values.asReadonly();

  // The offer in a URL may suggest a design and transaction. Viewing requests
  // deliberately do not retain an offer ID or reserve commercial inventory.
  readonly context = computed(() => {
    const value = this.formValue();
    return this.leadContext.resolve('book-viewing', convertToParamMap({
      ...(this.residenceOptions().some(option => option.value === value.residence)
        ? { residence: value.residence } : {}),
      ...(value.transaction ? { transaction: value.transaction } : {})
    })).context;
  });

  readonly residenceLabel = computed(() =>
    this.residenceOptions().find(option => option.value === this.formValue().residence)?.label ??
    'Any residence / undecided'
  );

  readonly transactionLabel = computed(() => {
    const transaction = this.context().transactionType;
    return transaction === 'sale' ? 'Buying' : transaction === 'rent' ? 'Renting' : 'Buying or renting';
  });

  readonly selectedResidence = computed(() => {
    const id = this.context().residenceId;
    return id ? this.residences.getResidenceById(id) : undefined;
  });

  readonly selectedImage = computed(() => {
    const design = this.selectedResidence();
    const context = this.context();
    if (design?.image) return design.image;
    if (!context.isPreview) return '';
    return context.residenceType
      ? previewCovers[context.residenceType]
      : DEMO_IMAGES.property.hero;
  });

  readonly imageFailed = linkedSignal(() => {
    this.selectedImage();
    return false;
  });

  readonly dateLabel = computed(() => viewingDateLabel(this.formValue().preferredDate));
  readonly timeLabel = computed(() =>
    this.timeOptions.find(option => option.value === this.formValue().preferredTime)?.label ?? ''
  );

  constructor() {
    afterNextRender(() => this.refreshMinDate());

    // Update route-based preferences without losing the visitor's contact and date fields.
    effect(() => {
      const preference = this.initialPreference();
      untracked(() => {
        this.form.patchValue(preference, { emitEvent: false });
        this.syncForm();
        this.submission.reset();
        this.reviewed.set(false);
        this.attempted.set(false);
        this.issues.set([]);
      });
    });

    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      if (!this.syncForm()) return;
      this.submission.reset();
      this.reviewed.set(false);
      if (this.attempted()) {
        const earliest = this.refreshMinDate();
        this.issues.set(validateLeadDraft(this.createDraft(), earliest).issues);
      }
    });
  }

  private syncForm(): boolean {
    const next = this.form.getRawValue();
    if (sameLeadFormValue(this.values(), next)) return false;
    this.values.set(next);
    return true;
  }

  private refreshMinDate(): string {
    const today = localCalendarDate();
    this.minDate.set(today);
    return today;
  }

  onDateFocus(): void {
    this.refreshMinDate();
  }

  fieldError(field: LeadValidationField): string | null {
    return this.issues().find(issue => issue.field === field)?.message ?? null;
  }

  onImageError(): void {
    this.imageFailed.set(true);
  }

  private createDraft(): LeadDraft {
    const value = this.formValue();
    return {
      context: this.context(),
      viewing: {
        preferredDate: value.preferredDate,
        preferredTime: value.preferredTime
      },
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
    this.syncForm();
    this.attempted.set(true);
    // Refresh at interaction time to handle a tab left open overnight.
    const result = validateLeadDraft(this.createDraft(), this.refreshMinDate());
    this.issues.set(result.issues);
    this.reviewed.set(result.valid);
  }

  onSubmit(): void {
    if (!this.reviewed() || this.submission.busy() || this.submission.completed()) return;
    this.syncForm();
    const draft = this.createDraft();
    const result = validateLeadDraft(draft, this.refreshMinDate());
    this.issues.set(result.issues);
    this.reviewed.set(result.valid);
    if (result.valid) this.submission.submit(draft);
  }

  resetDetails(): void {
    if (this.submission.busy()) return;
    this.submission.reset();

    this.form.reset({
      ...this.initialPreference(),
      preferredDate: '', preferredTime: 'flexible',
      fullName: '', email: '', phone: '', preferredMethod: 'email',
      message: '', consentToContact: false
    }, { emitEvent: false });
    this.syncForm();
    this.refreshMinDate();
    this.attempted.set(false);
    this.issues.set([]);
    this.reviewed.set(false);
  }
}
