import { describe, expect, it } from 'vitest';
import type { PricingOffer, TransactionType } from '../models/pricing.model';
import type { ResidenceCardData } from '../models/residence-card.model';
import {
  DEFAULT_RESIDENCE_FILTERS,
  type ResidenceFilters
} from '../models/residence-filter.model';
import {
  buildResidencePricingIndex,
  lookupResidencePricing,
  filterResidenceCollection,
  comparableResidencePrice
} from './residence-commercial.utils';

const residence = (id: string, bedrooms = 1): ResidenceCardData => ({
  id, name: id, description: '', image: '', bedrooms,
  availability: 'on-request', isPreview: true,
  salePrice: 1, monthlyRent: 1
});

const offer = (
  id: string,
  residenceId: string | undefined,
  transactionType: TransactionType = 'sale',
  overrides: Partial<PricingOffer> = {}
): PricingOffer => ({
  id, residenceId, transactionType,
  residenceType: 'one-bedroom', title: id,
  price: {
    type: 'fixed',
    amount: transactionType === 'sale' ? 6500000 : 55000,
    currency: 'KES',
    billingPeriod: transactionType === 'sale' ? 'one-time' : 'monthly'
  },
  active: true, featured: false, sortOrder: 1, isPreview: true,
  availability: { status: 'available', availableUnits: 1 },
  ...overrides
});

const first = residence('one-bedroom', 1);
const second = residence('two-bedroom', 2);
const third = residence('three-bedroom', 3);
const residences = [first, second, third];

const data = [
  offer('a-sale', first.id),
  offer('b-sale', second.id, 'sale', {
    price: { type: 'from', amount: 9500000, currency: 'KES', billingPeriod: 'one-time' },
    availability: { status: 'limited', availableUnits: 1 }
  }),
  offer('a-rent', first.id, 'rent'),
  offer('b-rent', second.id, 'rent', {
    price: { type: 'fixed', amount: 85000, currency: 'KES', billingPeriod: 'monthly' },
    availability: { status: 'reserved', availableUnits: 0 }
  }),
  offer('c-rent', third.id, 'rent', {
    price: { type: 'on-request', currency: 'KES', billingPeriod: 'monthly' },
    availability: { status: 'on-request' }
  })
];

const index = buildResidencePricingIndex(data);
const filter = (overrides: Partial<ResidenceFilters>) =>
  filterResidenceCollection(residences, index, { ...DEFAULT_RESIDENCE_FILTERS, ...overrides })
    .map(item => item.id);

describe('Residence commercial consistency', () => {
  it('uses the catalogue price and ignores legacy amounts', () => {
    expect(lookupResidencePricing(index, first.id).sale.priceLabel)
      .toBe('KSh 6,500,000');
  });

  it('keeps sale and rental statuses independent', () => {
    const pricing = lookupResidencePricing(index, second.id);
    expect(pricing.sale.availabilityLabel).toBe('Limited Availability');
    expect(pricing.rent.availabilityLabel).toBe('Reserved');
    expect(pricing.rent.priceLabel).toBe('KSh 85,000 / month');
  });

  it('does not link unassigned or inactive offers', () => {
    const other = buildResidencePricingIndex([
      offer('studio-sale', undefined),
      offer('inactive', first.id, 'sale', { active: false })
    ]);
    expect(other.size).toBe(0);
    expect(lookupResidencePricing(other, first.id).sale.offer).toBeNull();
  });

  it('retains designs without active commercial offers in the unfiltered list', () => {
    expect(filterResidenceCollection(residences, new Map(), DEFAULT_RESIDENCE_FILTERS))
      .toEqual(residences);
  });

  it('filters buy and rent by actual linked offers', () => {
    expect(filter({ purpose: 'buy' })).toEqual([first.id, second.id]);
    expect(filter({ purpose: 'rent' })).toEqual(residences.map(item => item.id));
  });

  it('applies availability to the chosen transaction', () => {
    expect(filter({ purpose: 'rent', availability: 'available' })).toEqual([first.id]);
    expect(filter({ purpose: 'rent', availability: 'reserved' })).toEqual([second.id]);
    expect(filter({ purpose: 'buy', availability: 'limited' })).toEqual([second.id]);
    expect(filter({ purpose: 'all', availability: 'reserved' })).toEqual([second.id]);
  });

  it('filters numeric prices and excludes undisclosed prices from ranges', () => {
    expect(filter({ purpose: 'rent', minPrice: 60000, maxPrice: 90000 }))
      .toEqual([second.id]);
    expect(filter({ purpose: 'buy', minPrice: 10000000, maxPrice: 5000000 }))
      .toEqual([]);
  });

  it('sorts disclosed prices and keeps undisclosed prices last in both directions', () => {
    expect(filter({ purpose: 'rent', sort: 'price-asc' }))
      .toEqual([first.id, second.id, third.id]);
    expect(filter({ purpose: 'rent', sort: 'price-desc' }))
      .toEqual([second.id, first.id, third.id]);
  });

  it('does not compare different currencies', () => {
    const foreignIndex = buildResidencePricingIndex([
      offer('usd-sale', first.id, 'sale', {
        price: { type: 'fixed', amount: 50000, currency: 'USD', billingPeriod: 'one-time' }
      })
    ]);
    expect(comparableResidencePrice(lookupResidencePricing(foreignIndex, first.id).sale))
      .toBeNull();
  });

  it('combines bedroom and commercial filters without mutating the source', () => {
    expect(filter({ bedrooms: 2, purpose: 'rent', availability: 'reserved' }))
      .toEqual([second.id]);
    expect(residences.map(item => item.id)).toEqual([first.id, second.id, third.id]);
  });
});
