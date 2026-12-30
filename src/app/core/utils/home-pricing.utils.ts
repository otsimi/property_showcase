import { PricingOffer, TransactionType } from '../models/pricing.model';
import { hasAvailableInventory } from './pricing.utils';

/**
 * Select available offers by transaction.
 * Prefer featured offers, then offers with an associated residence design,
 * then the catalogue's recommended order. Fall back to non-featured offers.
 */
export function selectHomepageOffers(
  offers: readonly PricingOffer[],
  transaction: TransactionType,
  limit = 2
): readonly PricingOffer[] {
  return offers
    .filter(offer =>
      offer.transactionType === transaction &&
      hasAvailableInventory(offer)
    )
    .sort((a, b) =>
      Number(b.featured) - Number(a.featured) ||
      Number(!!b.residenceId) - Number(!!a.residenceId) ||
      a.sortOrder - b.sortOrder
    )
    .slice(0, Math.max(0, limit));
}
