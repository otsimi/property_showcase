import {
    describe,
    it,
    expect
  } from 'vitest';
  
  import {
    convertToParamMap
  } from '@angular/router';
  
  import {
    PREVIEW_PRICING_OFFERS
  } from '../constants/pricing.constants';
  
  import {
    DEFAULT_COMMERCIAL_FILTERS
  } from '../constants/pricing-filter.constants';
  
  import {
    normalizeCommercialPrice,
    normalizeCommercialFilters,
    isCommercialPriceRangeValid,
    filterCommercialOffers,
    sortCommercialOffers,
    getCommercialOfferPrice,
    commercialFiltersFromUrl,
    commercialFiltersToUrl
  } from './pricing-filter.utils';
  
  describe('Commercial pricing filters', () => {
  
    const offers = PREVIEW_PRICING_OFFERS;
  
    const defaults = DEFAULT_COMMERCIAL_FILTERS;
  
    // =============================================
    // PRICE NORMALIZATION
    // =============================================
  
    it('should normalize empty prices', () => {
  
      expect(normalizeCommercialPrice(''))
  
        .toBeNull();
  
      expect(normalizeCommercialPrice(null))
  
        .toBeNull();
  
    });
  
    it('should normalize numeric strings', () => {
  
      expect(normalizeCommercialPrice('55000'))
  
        .toBe(55000);
  
    });
  
    it('should reject negative prices', () => {
  
      expect(normalizeCommercialPrice(-100))
  
        .toBeNull();
  
    });
  
    it('should reject invalid numeric values', () => {
  
      expect(normalizeCommercialPrice('invalid'))
  
        .toBeNull();
  
      expect(normalizeCommercialPrice(Infinity))
  
        .toBeNull();
  
    });
  
    it('should preserve a zero price boundary', () => {
  
      expect(normalizeCommercialPrice(0))
  
        .toBe(0);
  
    });
  
    // =============================================
    // TRANSACTION FILTERING
    // =============================================
  
    it('should return sale offers by default', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        defaults
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(
  
          offer => offer.transactionType === 'sale'
  
        )
  
      ).toBe(true);
  
    });
  
    it('should return rental offers', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          transactionType: 'rent'
  
        }
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(
  
          offer => offer.transactionType === 'rent'
  
        )
  
      ).toBe(true);
  
    });
  
    // =============================================
    // RESIDENCE FILTERING
    // =============================================
  
    it('should filter by residence type', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          residenceType: 'two-bedroom'
  
        }
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(
  
          offer =>
  
            offer.residenceType === 'two-bedroom'
  
        )
  
      ).toBe(true);
  
    });
  
    // =============================================
    // AVAILABILITY FILTERING
    // =============================================
  
    it('should filter by availability', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          availability: 'available'
  
        }
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(
  
          offer =>
  
            offer.availability.status === 'available'
  
        )
  
      ).toBe(true);
  
    });
  
    // =============================================
    // BUDGET FILTERING
    // =============================================
  
    it('should apply the minimum price', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          minPrice: 6000000
  
        }
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(offer => {
  
          const price = getCommercialOfferPrice(offer);
  
          return price !== null && price >= 6000000;
  
        })
  
      ).toBe(true);
  
    });
  
    it('should apply the maximum rental price', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          transactionType: 'rent',
  
          maxPrice: 80000
  
        }
  
      );
  
      expect(results.length).toBeGreaterThan(0);
  
      expect(
  
        results.every(offer => {
  
          const price = getCommercialOfferPrice(offer);
  
          return price !== null && price <= 80000;
  
        })
  
      ).toBe(true);
  
    });
  
    it('should reject an inverted price range', () => {
  
      const filters = {
  
        ...defaults,
  
        minPrice: 100000,
  
        maxPrice: 50000
  
      };
  
      expect(
  
        isCommercialPriceRangeValid(filters)
  
      ).toBe(false);
  
      expect(
  
        filterCommercialOffers(offers, filters)
  
      ).toEqual([]);
  
    });
  
    it('should allow equal price boundaries', () => {
  
      expect(
  
        isCommercialPriceRangeValid({
  
          ...defaults,
  
          minPrice: 55000,
  
          maxPrice: 55000
  
        })
  
      ).toBe(true);
  
    });
  
    it('should retain undisclosed prices without a budget', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          transactionType: 'rent'
  
        }
  
      );
  
      expect(
  
        results.some(
  
          offer => offer.price.type === 'on-request'
  
        )
  
      ).toBe(true);
  
    });
  
    it('should exclude undisclosed prices with a budget', () => {
  
      const results = filterCommercialOffers(
  
        offers,
  
        {
  
          ...defaults,
  
          transactionType: 'rent',
  
          maxPrice: 1000000
  
        }
  
      );
  
      expect(
  
        results.some(
  
          offer => offer.price.type === 'on-request'
  
        )
  
      ).toBe(false);
  
    });
  
    // =============================================
    // SORTING
    // =============================================
  
    it('should sort numeric prices ascending', () => {
  
      const results = sortCommercialOffers(
  
        offers,
  
        'price-asc'
  
      );
  
      const prices = results
  
        .map(getCommercialOfferPrice)
  
        .filter(
  
          (price): price is number => price !== null
  
        );
  
      expect(prices).toEqual(
  
        [...prices].sort((a, b) => a - b)
  
      );
  
    });
  
    it('should sort numeric prices descending', () => {
  
      const results = sortCommercialOffers(
  
        offers,
  
        'price-desc'
  
      );
  
      const prices = results
  
        .map(getCommercialOfferPrice)
  
        .filter(
  
          (price): price is number => price !== null
  
        );
  
      expect(prices).toEqual(
  
        [...prices].sort((a, b) => b - a)
  
      );
  
    });
  
    it('should place undisclosed prices last', () => {
  
      const results = sortCommercialOffers(
  
        offers,
  
        'price-desc'
  
      );
  
      expect(
  
        results.at(-1)?.price.type
  
      ).toBe('on-request');
  
    });
  
    it('should preserve recommended ordering', () => {
  
      expect(
  
        sortCommercialOffers(offers, 'recommended')
  
      ).toEqual(offers);
  
    });
  
    it('should not mutate catalogue data', () => {
  
      const originalOrder = offers.map(
  
        offer => offer.id
  
      );
  
      sortCommercialOffers(offers, 'price-desc');
  
      expect(
  
        offers.map(offer => offer.id)
  
      ).toEqual(originalOrder);
  
    });
  
    // =============================================
    // URL PERSISTENCE
    // =============================================
  
    it('should restore filters from URL parameters', () => {
  
      const filters = commercialFiltersFromUrl(
  
        convertToParamMap({
  
          transaction: 'rent',
  
          residence: 'one-bedroom',
  
          availability: 'available',
  
          maxPrice: '80000',
  
          sort: 'price-asc'
  
        })
  
      );
  
      expect(filters.transactionType).toBe('rent');
  
      expect(filters.residenceType).toBe('one-bedroom');
  
      expect(filters.availability).toBe('available');
  
      expect(filters.maxPrice).toBe(80000);
  
      expect(filters.sort).toBe('price-asc');
  
    });
  
    it('should restore defaults for invalid URL options', () => {
  
      const filters = commercialFiltersFromUrl(
  
        convertToParamMap({
  
          transaction: 'invalid',
  
          residence: 'unknown',
  
          availability: 'unknown',
  
          minPrice: '-100',
  
          sort: 'invalid'
  
        })
  
      );
  
      expect(filters).toEqual(defaults);
  
    });
  
    it('should serialize active filters', () => {
  
      const params = commercialFiltersToUrl({
  
        ...defaults,
  
        transactionType: 'rent',
  
        maxPrice: 80000
  
      });
  
      expect(params['transaction']).toBe('rent');
  
      expect(params['maxPrice']).toBe(80000);
  
    });
  
    it('should remove default URL parameters', () => {
  
      const params = commercialFiltersToUrl(defaults);
  
      expect(
  
        Object.values(params).every(
  
          value => value === null
  
        )
  
      ).toBe(true);
  
    });
  
    it('should normalize an empty filter object', () => {
  
      expect(
  
        normalizeCommercialFilters({})
  
      ).toEqual(defaults);
  
    });
  
  });