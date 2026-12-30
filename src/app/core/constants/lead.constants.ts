import type {
  LeadContactMethod,
  LeadIntent,
  ViewingTimePreference
} from '../models/lead.model';

export interface LeadOption<T extends string> {
  readonly value: T;
  readonly label: string;
}

export const LEAD_INTENT_LABELS: Readonly<Record<LeadIntent, string>> = {
  general: 'General inquiry',
  availability: 'Check availability',
  pricing: 'Pricing inquiry',
  viewing: 'Request a viewing'
};

export const LEAD_CONTACT_OPTIONS: readonly LeadOption<LeadContactMethod>[] = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' }
];

/** Preferences, not confirmed appointments or published office hours. */
export const VIEWING_TIME_OPTIONS: readonly LeadOption<ViewingTimePreference>[] = [
  { value: 'morning', label: 'Morning' },
  { value: 'afternoon', label: 'Afternoon' },
  { value: 'flexible', label: 'Flexible' }
];

export const LEAD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  phoneMinDigits: 7,
  phoneMaxDigits: 15,
  messageMax: 1000
} as const;
