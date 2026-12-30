import type { ResidenceType, TransactionType } from './pricing.model';

/** The page that opened the request form. */
export type LeadSource = 'contact' | 'inquiries' | 'book-viewing';

/** What the visitor is requesting, not what has been confirmed. */
export type LeadIntent = 'general' | 'availability' | 'pricing' | 'viewing';

export type LeadContactMethod = 'email' | 'phone';
export type ViewingTimePreference = 'morning' | 'afternoon' | 'flexible';

/** Validated context derived from existing catalogue entries. */
export interface LeadContext {
  readonly source: LeadSource;
  readonly intent: LeadIntent;
  readonly residenceId?: string;
  readonly residenceType?: ResidenceType;
  readonly offerId?: string;
  readonly transactionType?: TransactionType;
  readonly isPreview: boolean;
}

export interface LeadQuery {
  readonly enquiry?: string | null;
  readonly residence?: string | null;
  readonly offer?: string | null;
  readonly transaction?: string | null;
}

export type LeadContextIssueCode =
  | 'unknown-offer'
  | 'offer-unavailable'
  | 'unknown-residence'
  | 'invalid-transaction'
  | 'transaction-mismatch'
  | 'residence-mismatch';

export interface LeadContextIssue {
  readonly code: LeadContextIssueCode;
  readonly message: string;
}

export interface LeadContextResolution {
  readonly context: LeadContext;
  readonly issues: readonly LeadContextIssue[];
}

export interface LeadContact {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly preferredMethod: LeadContactMethod;
}

/** Requested date in YYYY-MM-DD, not a reserved or confirmed time slot. */
export interface ViewingPreference {
  readonly preferredDate: string;
  readonly preferredTime: ViewingTimePreference;
}

/** In-memory form input. Not persisted or submitted in Phase 10A. */
export interface LeadDraft {
  readonly context: LeadContext;
  readonly contact: LeadContact;
  readonly message: string;
  readonly viewing?: ViewingPreference;
  readonly consentToContact: boolean;
}

export type LeadValidationField =
  | 'fullName'
  | 'email'
  | 'phone'
  | 'preferredMethod'
  | 'message'
  | 'preferredDate'
  | 'preferredTime'
  | 'consentToContact';

export interface LeadValidationIssue {
  readonly field: LeadValidationField;
  readonly message: string;
}

export interface LeadValidationResult {
  readonly valid: boolean;
  readonly issues: readonly LeadValidationIssue[];
}
