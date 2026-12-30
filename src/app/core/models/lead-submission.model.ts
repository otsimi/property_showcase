import type { LeadContact, LeadIntent, LeadSource, ViewingPreference } from './lead.model';
import type { ResidenceType, TransactionType } from './pricing.model';

export type LeadSubmissionMode = 'preview' | 'disabled' | 'http';

export interface LeadSubmissionConfig {
  readonly mode: LeadSubmissionMode;
  readonly endpoint: string;
  readonly timeoutMs: number;
}

/** Proposed request contract; the server must independently validate these fields. */
export interface LeadSubmissionPayload {
  readonly schemaVersion: 1;
  readonly requestId: string;
  readonly source: LeadSource;
  readonly intent: LeadIntent;
  readonly residenceId?: string;
  readonly residenceType?: ResidenceType;
  readonly offerId?: string;
  readonly transactionType?: TransactionType;
  readonly contact: LeadContact;
  readonly message: string;
  readonly viewing?: ViewingPreference;
  readonly consentToContact: true;
}

export interface LeadAcceptedReceipt {
  readonly status: 'accepted';
  readonly reference: string;
}

export type LeadSubmissionResult =
  | { readonly status: 'preview' }
  | LeadAcceptedReceipt
  | { readonly status: 'error'; readonly message: string; readonly retryable: boolean };

export type LeadSubmissionState =
  | { readonly status: 'idle' }
  | { readonly status: 'submitting' }
  | LeadSubmissionResult;
