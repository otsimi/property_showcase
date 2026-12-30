import type { LeadContext } from '../models/lead.model';
import type { PricingOffer, ResidenceType, TransactionType } from '../models/pricing.model';
import type { ResidenceCardData } from '../models/residence-card.model';

export interface ViewingResidenceOption {
  readonly value: string;
  readonly label: string;
}

/** Native date inputs represent calendar days, not UTC instants. */
export function localCalendarDate(date: Date = new Date()): string {
  if (!Number.isFinite(date.getTime())) return '';
  const year = String(date.getFullYear()).padStart(4, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return year + '-' + month + '-' + day;
}

/** Date-only display uses a fixed UTC formatter to avoid shifting the chosen day. */
export function viewingDateLabel(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const date = new Date(value + 'T00:00:00Z');
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== value) {
    return '';
  }
  return new Intl.DateTimeFormat('en-KE', {
    year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
  }).format(date);
}

/** Actual designs first, then standalone commercial categories. */
export function viewingResidenceOptions(
  residences: readonly ResidenceCardData[],
  offers: readonly PricingOffer[],
  labels: Readonly<Record<ResidenceType, string>>,
  previewMode: boolean
): readonly ViewingResidenceOption[] {
  const options = new Map<string, string>();
  // A preview-only design must not leak into a confirmed catalogue.
  for (const residence of residences) {
    if (previewMode || !residence.isPreview) {
      options.set(residence.id, residence.name);
    }
  }
  const designIds = new Set(options.keys());
  for (const offer of offers) {
    if (!offer.active || (!previewMode && offer.isPreview)) continue;
    if (offer.residenceId && designIds.has(offer.residenceId)) continue;
    if (!options.has(offer.residenceType)) {
      options.set(offer.residenceType, labels[offer.residenceType]);
    }
  }
  return Array.from(options, ([value, label]) => ({ value, label }));
}

/** A URL can suggest a preference, but only an actual visible option is selected. */
export function viewingRoutePreferences(
  context: LeadContext,
  options: readonly ViewingResidenceOption[]
): { residence: string; transaction: '' | TransactionType } {
  const value = context.residenceId ?? context.residenceType ?? '';
  return {
    residence: options.some(option => option.value === value) ? value : '',
    transaction: context.transactionType ?? ''
  };
}
