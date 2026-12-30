import { InjectionToken } from '@angular/core';
import { PROPERTY_CONFIG } from './property.config';
import type { LeadSubmissionConfig } from '../models/lead-submission.model';

/**
 * No customer information leaves the browser in the default preview mode.
 * Before enabling HTTP, configure a verified endpoint, set the property
 * preview flag to false, and implement the documented server contract.
 */
export const LEAD_SUBMISSION_CONFIG = {
  mode: 'preview',
  endpoint: '',
  timeoutMs: 15000
} as const satisfies LeadSubmissionConfig;

export const LEAD_SUBMISSION_SETTINGS = new InjectionToken<LeadSubmissionConfig>(
  'Lead submission settings', { providedIn: 'root', factory: () => LEAD_SUBMISSION_CONFIG }
);

export const LEAD_PROPERTY_PREVIEW_MODE = new InjectionToken<boolean>(
  'Lead property preview mode',
  { providedIn: 'root', factory: () => PROPERTY_CONFIG.development.previewMode }
);
