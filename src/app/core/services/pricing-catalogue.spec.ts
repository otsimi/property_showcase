import { TestBed } from '@angular/core/testing';

import {

    describe,
    it,
    expect,
    beforeEach
  
  } from 'vitest';

import { PricingCatalogue } from './pricing-catalogue';

import {

  PREVIEW_PRICING_OFFERS,
  DEFAULT_PRICING_FILTERS

} from '../constants/pricing.constants';

import {

  formatResidencePrice,
  validatePricingOffer

} from '../utils/pricing.utils';

describe('PricingCatalogue', () => {

  let catalogue: PricingCatalogue;

  beforeEach(() => {

    TestBed.configureTestingModule({});

    catalogue = TestBed.inject(PricingCatalogue);

  });

  // =============================================
  // DATA VALIDATION
  // =============================================

  it('should contain valid commercial offers', () => {

    expect(catalogue.validationErrors())

      .toEqual([]);

  });

  it('should contain unique preview offer IDs', () => {

    const ids = PREVIEW_PRICING_OFFERS.map(

      offer => offer.id

    );

    expect(new Set(ids).size)

      .toBe(ids.length);

  });

  // =============================================
  // PREVIEW DATA
  // =============================================

  it('should select the correct dataset', () => {

    expect(catalogue.totalOffers())

      .toBe(catalogue.previewMode ? 8 : 0);

  });

  it('should separate sale and rental offers', () => {

    expect(catalogue.saleOffers().length)

      .toBe(catalogue.previewMode ? 4 : 0);

    expect(catalogue.rentalOffers().length)

      .toBe(catalogue.previewMode ? 4 : 0);

  });

  it('should calculate available offers', () => {

    expect(catalogue.availableOffers().length)

      .toBe(catalogue.previewMode ? 6 : 0);

  });

  it('should calculate known available inventory', () => {

    expect(catalogue.summary().knownAvailableUnits)

      .toBe(catalogue.previewMode ? 20 : 0);

  });

  // =============================================
  // FILTERING
  // =============================================

  it('should filter rental offers', () => {

    const offers = catalogue.getFilteredOffers({

      ...DEFAULT_PRICING_FILTERS,

      transactionType: 'rent'

    });

    expect(offers.every(offer =>

      offer.transactionType === 'rent'

    )).toBe(true);

    expect(offers.length)

      .toBe(catalogue.previewMode ? 4 : 0);

  });

  it('should filter by residence type', () => {

    const offers =

      catalogue.getOffersByResidenceType('studio');

    expect(offers.length)

      .toBe(catalogue.previewMode ? 2 : 0);

  });

  it('should filter sale prices by maximum amount', () => {

    const offers = catalogue.getFilteredOffers({

      ...DEFAULT_PRICING_FILTERS,

      transactionType: 'sale',

      maxPrice: 7000000

    });

    expect(offers.length)

      .toBe(catalogue.previewMode ? 2 : 0);

  });

  it('should reject mixed transaction price filters', () => {

    const offers = catalogue.getFilteredOffers({

      ...DEFAULT_PRICING_FILTERS,

      maxPrice: 7000000

    });

    expect(offers.length).toBe(0);

  });

  // =============================================
  // STARTING PRICES
  // =============================================

  it('should calculate the starting sale price', () => {

    expect(catalogue.getStartingPrice('sale'))

      .toBe(

        catalogue.previewMode

          ? 4500000

          : null

      );

  });

  it('should calculate the starting rental price', () => {

    expect(catalogue.getStartingPrice('rent'))

      .toBe(

        catalogue.previewMode

          ? 35000

          : null

      );

  });

  // =============================================
  // SORTING
  // =============================================

  it('should keep price-on-request offers last', () => {

    const offers = catalogue.getFilteredOffers(

      {

        ...DEFAULT_PRICING_FILTERS,

        transactionType: 'rent'

      },

      'price-descending'

    );

    if (catalogue.previewMode) {

      expect(offers.at(-1)?.price.type)

        .toBe('on-request');

    } else {

      expect(offers.length).toBe(0);

    }

  });

  // =============================================
  // PRICE FORMATTING
  // =============================================

  it('should format starting prices', () => {

    expect(formatResidencePrice({

      type: 'from',

      amount: 4500000,

      currency: 'KES',

      billingPeriod: 'one-time'

    })).toBe('From KSh 4,500,000');

  });

  it('should format monthly rental prices', () => {

    expect(formatResidencePrice({

      type: 'fixed',

      amount: 55000,

      currency: 'KES',

      billingPeriod: 'monthly'

    })).toBe('KSh 55,000 / month');

  });

  it('should format price-on-request offers', () => {

    expect(formatResidencePrice({

      type: 'on-request',

      currency: 'KES',

      billingPeriod: 'monthly'

    })).toBe('Price on request');

  });

  // =============================================
  // INVALID DATA
  // =============================================

  it('should reject negative prices', () => {

    const offer = PREVIEW_PRICING_OFFERS[0]!;

    const errors = validatePricingOffer({

      ...offer,

      price: {

        type: 'fixed',

        amount: -100,

        currency: 'KES',

        billingPeriod: 'one-time'

      }

    });

    expect(errors.length).toBeGreaterThan(0);

  });

  it('should reject excessive inventory allocation', () => {

    const offer = PREVIEW_PRICING_OFFERS[0]!;

    const errors = validatePricingOffer({

      ...offer,

      availability: {

        status: 'available',

        totalUnits: 2,

        availableUnits: 10

      }

    });

    expect(errors.length).toBeGreaterThan(0);

  });

});