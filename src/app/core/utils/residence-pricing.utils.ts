import {
  PricingOffer,
  TransactionType
} from '../models/pricing.model';

import {
  canEnquire,
  formatResidencePrice,
  getAvailabilityLabel,
  hasAvailableInventory
} from './pricing.utils';

export interface ResidenceCommercialSummary {
  readonly transactionType: TransactionType;
  readonly offer: PricingOffer | null;
  readonly offerCount: number;
  readonly priceLabel: string;
  readonly availabilityLabel: string;
  readonly enquiryAllowed: boolean;
}

/**
 * Summarizes one transaction using an actual catalogue offer.
 * Prefer available inventory, then enquiry-eligible offers, then closed offers.
 * Preserve catalogue recommendation ordering rather than comparing currencies.
 */
export function summarizeResidencePricing(
  offers: readonly PricingOffer[],
  transactionType: TransactionType
): ResidenceCommercialSummary {
  const matching = offers
    .filter(offer =>
      offer.active && offer.transactionType === transactionType
    )
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const offer =
    matching.find(hasAvailableInventory) ??
    matching.find(canEnquire) ??
    matching[0] ??
    null;

  return {
    transactionType,
    offer,
    offerCount: matching.length,
    priceLabel: offer
      ? formatResidencePrice(offer.price)
      : 'To be confirmed',
    availabilityLabel: offer
      ? getAvailabilityLabel(offer.availability.status)
      : 'Availability to be confirmed',
    enquiryAllowed: offer !== null && canEnquire(offer)
  };
}
