import type { PricingOffer, TransactionType } from '../models/pricing.model';
import type { ResidenceCardData } from '../models/residence-card.model';
import type { ResidenceFilters } from '../models/residence-filter.model';
import type { ResidenceCommercialSummary } from './residence-pricing.utils';
import { summarizeResidencePricing } from './residence-pricing.utils';
import { PRICING_CONFIG } from '../constants/pricing.constants';

export interface ResidenceCommercialPricing {
  readonly sale: ResidenceCommercialSummary;
  readonly rent: ResidenceCommercialSummary;
}

const emptyPricing: ResidenceCommercialPricing = {
  sale: summarizeResidencePricing([], 'sale'),
  rent: summarizeResidencePricing([], 'rent')
};

/** Index active offers by exact residence ID, not by bedroom category. */
export function buildResidencePricingIndex(
  offers: readonly PricingOffer[]
): ReadonlyMap<string, ResidenceCommercialPricing> {
  const groups = new Map<string, PricingOffer[]>();

  for (const offer of offers) {
    if (!offer.active || !offer.residenceId) {
      continue;
    }

    const group = groups.get(offer.residenceId) ?? [];
    group.push(offer);
    groups.set(offer.residenceId, group);
  }

  const result = new Map<string, ResidenceCommercialPricing>();

  for (const [id, matching] of groups) {
    result.set(id, {
      sale: summarizeResidencePricing(matching, 'sale'),
      rent: summarizeResidencePricing(matching, 'rent')
    });
  }

  return result;
}

export function lookupResidencePricing(
  index: ReadonlyMap<string, ResidenceCommercialPricing>,
  residenceId: string
): ResidenceCommercialPricing {
  return index.get(residenceId) ?? emptyPricing;
}

/** Numeric sorting/ranges are comparable only in the configured currency. */
export function comparableResidencePrice(
  summary: ResidenceCommercialSummary
): number | null {
  const offer = summary.offer;

  if (!offer) {
    return null;
  }

  const price = offer.price;
  const expectedPeriod =
    summary.transactionType === 'sale' ? 'one-time' : 'monthly';

  if (
    price.type === 'on-request' ||
    price.currency !== PRICING_CONFIG.defaultCurrency ||
    price.billingPeriod !== expectedPeriod ||
    !Number.isFinite(price.amount) ||
    price.amount <= 0
  ) {
    return null;
  }

  return price.amount;
}

/**
 * Filter by the representative offers actually shown on each residence card.
 * For a specific purpose, use the corresponding transaction only.
 */
export function filterResidenceCollection(
  residences: readonly ResidenceCardData[],
  index: ReadonlyMap<string, ResidenceCommercialPricing>,
  filters: ResidenceFilters
): ResidenceCardData[] {
  const transaction: TransactionType | null =
    filters.purpose === 'buy' ? 'sale' :
    filters.purpose === 'rent' ? 'rent' : null;

  const minimum = filters.minPrice;
  const maximum = filters.maxPrice;

  if (transaction && minimum !== null && maximum !== null && minimum > maximum) {
    return [];
  }

  const results = residences.filter(residence => {
    if (filters.bedrooms !== null && residence.bedrooms !== filters.bedrooms) {
      return false;
    }

    const pricing = lookupResidencePricing(index, residence.id);
    const options = transaction
      ? [pricing[transaction]]
      : [pricing.sale, pricing.rent];

    if (transaction && !options[0]?.offer) {
      return false;
    }

    if (filters.availability !== 'all' &&
        !options.some(option => option.offer?.availability.status === filters.availability)) {
      return false;
    }

    if (transaction && (minimum !== null || maximum !== null)) {
      const price = comparableResidencePrice(pricing[transaction]);

      if (price === null ||
          (minimum !== null && price < minimum) ||
          (maximum !== null && price > maximum)) {
        return false;
      }
    }

    return true;
  });

  switch (filters.sort) {
    case 'bedrooms-asc':
      return results.sort((a, b) => a.bedrooms - b.bedrooms);
    case 'bedrooms-desc':
      return results.sort((a, b) => b.bedrooms - a.bedrooms);
    case 'price-asc':
    case 'price-desc':
      if (transaction) {
        return results.sort((a, b) => {
          const first = comparableResidencePrice(
            lookupResidencePricing(index, a.id)[transaction]
          );
          const second = comparableResidencePrice(
            lookupResidencePricing(index, b.id)[transaction]
          );

          if (first === null) {
            return second === null ? 0 : 1;
          }
          if (second === null) {
            return -1;
          }

          return filters.sort === 'price-asc'
            ? first - second
            : second - first;
        });
      }
  }

  return results;
}
