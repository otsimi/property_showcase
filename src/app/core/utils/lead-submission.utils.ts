import type { LeadDraft } from '../models/lead.model';
import type { LeadAcceptedReceipt, LeadSubmissionMode, LeadSubmissionPayload } from '../models/lead-submission.model';

/** Angular can emit form events when validators change, without changing input. */
export function sameLeadFormValue<T extends object>(previous: T, next: T): boolean {
  const keys = Object.keys(next) as (keyof T)[];
  return Object.keys(previous).length === keys.length &&
    keys.every(key => Object.hasOwn(previous, key) && previous[key] === next[key]);
}

/** A property preview must never accidentally create real leads. */
export function effectiveLeadMode(mode: LeadSubmissionMode, propertyPreview: boolean): LeadSubmissionMode {
  if (mode === 'disabled') return 'disabled';
  return propertyPreview ? 'preview' : mode;
}

export function isLeadEndpoint(endpoint: string): boolean {
  if (!endpoint || /[\s\\?#\u0000-\u001f\u007f]/.test(endpoint)) return false;
  // An explicitly configured same-origin API or an HTTPS endpoint.
  if (endpoint.startsWith('/') && !endpoint.startsWith('//')) return endpoint.length > 1;
  if (!/^https:\/\//i.test(endpoint)) return false;
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' && !!url.hostname && !url.username && !url.password;
  } catch {
    return false;
  }
}

/** Reject malformed success responses; don't treat every HTTP 2xx as accepted. */
export function isLeadReceipt(value: unknown): value is LeadAcceptedReceipt {
  if (!value || typeof value !== 'object') return false;
  const receipt = value as Record<string, unknown>;
  return receipt['status'] === 'accepted' &&
    typeof receipt['reference'] === 'string' &&
    /^[A-Za-z0-9_-]{1,100}$/.test(receipt['reference']);
}

export function buildLeadPayload(draft: LeadDraft, requestId: string): LeadSubmissionPayload {
  if (draft.consentToContact !== true || draft.context.isPreview) {
    throw new Error('Only consented non-preview drafts can be sent.');
  }
  const { context, contact } = draft;
  return {
    schemaVersion: 1,
    requestId,
    source: context.source,
    intent: context.intent,
    ...(context.residenceId ? { residenceId: context.residenceId } : {}),
    ...(context.residenceType ? { residenceType: context.residenceType } : {}),
    ...(context.offerId && context.intent === 'pricing' ? { offerId: context.offerId } : {}),
    ...(context.transactionType ? { transactionType: context.transactionType } : {}),
    contact: {
      fullName: contact.fullName.trim(), email: contact.email.trim(),
      phone: contact.phone.trim(), preferredMethod: contact.preferredMethod
    },
    message: draft.message.trim(),
    ...(context.intent === 'viewing' && draft.viewing ? {
      viewing: {
        preferredDate: draft.viewing.preferredDate,
        preferredTime: draft.viewing.preferredTime
      }
    } : {}),
    consentToContact: true
  };
}
