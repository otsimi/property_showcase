import { describe, expect, it } from 'vitest';
import { PricingOffer, TransactionType } from '../models/pricing.model';
import { selectHomepageOffers } from './home-pricing.utils';

function createOffer(
  id: string,
  transaction: TransactionType = 'sale',
  overrides: Partial<PricingOffer> = {}
): PricingOffer {
  return {
    id,
    title: 'Test Residence',
    residenceType: 'one-bedroom',
    transactionType: transaction,
    price: {
      type: 'fixed',
      amount: transaction === 'sale' ? 6500000 : 55000,
      currency: 'KES',
      billingPeriod: transaction === 'sale' ? 'one-time' : 'monthly'
    },
    availability: { status: 'available', availableUnits: 2 },
    active: true,
    featured: false,
    sortOrder: 1,
    isPreview: true,
    ...overrides
  };
}

describe('Homepage commercial offers', () => {
  it('filters by transaction type', () => {
    const sale = createOffer('sale');
    const rental = createOffer('rent', 'rent');
    expect(selectHomepageOffers([sale, rental], 'rent')).toEqual([rental]);
  });

  it('excludes inactive and reserved offers', () => {
    const active = createOffer('active');
    const inactive = createOffer('inactive', 'sale', { active: false });
    const reserved = createOffer('reserved', 'sale', {
      availability: { status: 'reserved', availableUnits: 0 }
    });
    expect(selectHomepageOffers([inactive, reserved, active], 'sale'))
      .toEqual([active]);
  });

  it('excludes offers with no available units', () => {
    const empty = createOffer('empty', 'sale', {
      availability: { status: 'available', availableUnits: 0 }
    });
    expect(selectHomepageOffers([empty], 'sale')).toEqual([]);
  });

  it('includes limited availability and unknown inventory', () => {
    const limited = createOffer('limited', 'sale', {
      availability: { status: 'limited', availableUnits: 1 }
    });
    const unknown = createOffer('unknown', 'sale', {
      availability: { status: 'available' }, sortOrder: 2
    });
    expect(selectHomepageOffers([limited, unknown], 'sale'))
      .toEqual([limited, unknown]);
  });

  it('prioritizes featured offers and linked designs', () => {
    const studio = createOffer('studio', 'sale', { featured: true });
    const linked = createOffer('linked', 'sale', {
      featured: true, residenceId: 'one-bedroom', sortOrder: 2
    });
    const ordinary = createOffer('ordinary');
    expect(selectHomepageOffers([ordinary, studio, linked], 'sale'))
      .toEqual([linked, studio]);
  });

  it('falls back to non-featured rentals in catalogue order', () => {
    const first = createOffer('first', 'rent', { sortOrder: 1 });
    const second = createOffer('second', 'rent', { sortOrder: 2 });
    expect(selectHomepageOffers([second, first], 'rent'))
      .toEqual([first, second]);
  });

  it('limits offers without mutating the source array', () => {
    const a = createOffer('a', 'sale', { sortOrder: 3 });
    const b = createOffer('b', 'sale', { sortOrder: 1 });
    const c = createOffer('c', 'sale', { sortOrder: 2 });
    const original = [a, b, c];
    expect(selectHomepageOffers(original, 'sale')).toEqual([b, c]);
    expect(original).toEqual([a, b, c]);
  });

  it('handles an empty catalogue', () => {
    expect(selectHomepageOffers([], 'sale')).toEqual([]);
  });
});
