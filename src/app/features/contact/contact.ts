import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  ArrowUpRight, CalendarDays, CheckCircle, ChevronRight, Clock,
  LucideAngularModule, Mail, MapPin, Phone
} from 'lucide-angular';
import { PROPERTY_CONFIG } from '../../core/config/property.config';
import { LEAD_CONTACT_OPTIONS, LEAD_LIMITS } from '../../core/constants/lead.constants';
import type { LeadDraft, LeadContactMethod, LeadValidationField, LeadValidationIssue } from '../../core/models/lead.model';
import { validateLeadDraft } from '../../core/utils/lead-validation.utils';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  private readonly fb = inject(FormBuilder).nonNullable;
  readonly property = PROPERTY_CONFIG;
  readonly contact = this.property.contact;
  readonly address = this.property.location.address;
  readonly ArrowUpRight = ArrowUpRight;
  readonly CalendarDays = CalendarDays;
  readonly CheckCircle = CheckCircle;
  readonly ChevronRight = ChevronRight;
  readonly Clock = Clock;
  readonly Mail = Mail;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly limits = LEAD_LIMITS;
  readonly contactOptions = LEAD_CONTACT_OPTIONS;
  readonly issues = signal<readonly LeadValidationIssue[]>([]);
  readonly reviewed = signal(false);
  readonly attempted = signal(false);

  readonly form = this.fb.group({
    fullName: '',
    email: '',
    phone: '',
    preferredMethod: this.fb.control<LeadContactMethod>('email'),
    message: '',
    consentToContact: false
  });

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.reviewed.set(false);
      if (this.attempted()) {
        this.issues.set(validateLeadDraft(this.createDraft()).issues);
      }
    });
  }

  fieldError(field: LeadValidationField): string | null {
    return this.issues().find(issue => issue.field === field)?.message ?? null;
  }

  private createDraft(): LeadDraft {
    const value = this.form.getRawValue();
    return {
      context: {
        source: 'contact', intent: 'general',
        isPreview: this.property.development.previewMode
      },
      contact: {
        fullName: value.fullName.trim(), email: value.email.trim(),
        phone: value.phone.trim(), preferredMethod: value.preferredMethod
      },
      message: value.message.trim(),
      consentToContact: value.consentToContact
    };
  }

  onReview(): void {
    this.attempted.set(true);
    const result = validateLeadDraft(this.createDraft());
    this.issues.set(result.issues);
    this.reviewed.set(result.valid);
  }

  resetDetails(): void {
    this.form.reset({
      fullName: '', email: '', phone: '', preferredMethod: 'email',
      message: '', consentToContact: false
    }, { emitEvent: false });
    this.attempted.set(false);
    this.issues.set([]);
    this.reviewed.set(false);
  }
}
