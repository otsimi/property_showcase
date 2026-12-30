import type {
  LeadDraft,
  LeadValidationIssue,
  LeadValidationResult
} from '../models/lead.model';
import { LEAD_LIMITS, VIEWING_TIME_OPTIONS } from '../constants/lead.constants';

function isEmail(value: string): boolean {
  return value.length <= LEAD_LIMITS.emailMax &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isPhone(value: string): boolean {
  const normalized = value.replace(/[\s()-]/g, '');
  if (!/^\+?\d+$/.test(normalized)) {
    return false;
  }
  const digits = normalized.replace(/^\+/, '').length;
  return digits >= LEAD_LIMITS.phoneMinDigits &&
    digits <= LEAD_LIMITS.phoneMaxDigits;
}

/** A date-only preference. No time zone conversion or invented time slots. */
export function isCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

/**
 * Validate a future form draft. Pass the earliest accepted date as an
 * ISO date in the property's local calendar when that rule is configured.
 * This does not confirm actual offer inventory or appointment availability.
 */
export function validateLeadDraft(
  draft: LeadDraft,
  earliestViewingDate?: string
): LeadValidationResult {
  const issues: LeadValidationIssue[] = [];
  const fullName = draft.contact.fullName.trim();
  const email = draft.contact.email.trim();
  const phone = draft.contact.phone.trim();
  const message = draft.message.trim();

  if (fullName.length < LEAD_LIMITS.nameMin ||
      fullName.length > LEAD_LIMITS.nameMax) {
    issues.push({ field: 'fullName', message: 'Enter your name (2-100 characters).' });
  }

  if (draft.contact.preferredMethod !== 'email' &&
      draft.contact.preferredMethod !== 'phone') {
    issues.push({ field: 'preferredMethod', message: 'Choose a contact method.' });
  }

  if (email ? !isEmail(email) : draft.contact.preferredMethod === 'email') {
    issues.push({ field: 'email', message: 'Enter a valid email address.' });
  }

  if (phone ? !isPhone(phone) : draft.contact.preferredMethod === 'phone') {
    issues.push({ field: 'phone', message: 'Enter a valid telephone number.' });
  }

  if (message.length > LEAD_LIMITS.messageMax) {
    issues.push({ field: 'message', message: 'Keep your message within 1000 characters.' });
  } else if (draft.context.intent === 'general' && !message) {
    issues.push({ field: 'message', message: 'Please tell us how we can help.' });
  }

  if (draft.context.intent === 'viewing') {
    const date = draft.viewing?.preferredDate ?? '';
    if (!isCalendarDate(date)) {
      issues.push({ field: 'preferredDate', message: 'Choose a valid preferred viewing date.' });
    } else if (earliestViewingDate && date < earliestViewingDate) {
      issues.push({ field: 'preferredDate', message: 'Choose a date on or after the earliest available request date.' });
    }
    if (!VIEWING_TIME_OPTIONS.some(option => option.value === draft.viewing?.preferredTime)) {
      issues.push({ field: 'preferredTime', message: 'Choose a preferred time of day.' });
    }
  }

  if (draft.consentToContact !== true) {
    issues.push({
      field: 'consentToContact',
      message: 'Please agree to being contacted about this request.'
    });
  }

  return { valid: issues.length === 0, issues };
}
