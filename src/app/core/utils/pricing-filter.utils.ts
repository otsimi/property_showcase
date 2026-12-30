import {
    ParamMap,
    Params
  } from '@angular/router';
  
  import {
    PricingOffer
  } from '../models/pricing.model';
  
  import {
    CommercialFilterState,
    CommercialFilterOption
  } from '../models/pricing-filter.model';
  
  import {
    DEFAULT_COMMERCIAL_FILTERS,
    COMMERCIAL_TRANSACTION_OPTIONS,
    COMMERCIAL_RESIDENCE_OPTIONS,
    COMMERCIAL_AVAILABILITY_OPTIONS,
    COMMERCIAL_SORT_OPTIONS
  } from '../constants/pricing-filter.constants';
  
  // =============================================
  // PRICE NORMALIZATION
  // =============================================
  
  export function normalizeCommercialPrice(
  
    value: unknown
  
  ): number | null {
  
    if (
  
      value === null ||
  
      value === undefined ||
  
      (
        typeof value === 'string' &&
        value.trim() === ''
      )
  
    ) {
  
      return null;
  
    }
  
    if (
  
      typeof value !== 'number' &&
  
      typeof value !== 'string'
  
    ) {
  
      return null;
  
    }
  
    const amount = Number(value);
  
    return Number.isFinite(amount) && amount >= 0
  
      ? amount
  
      : null;
  
  }
  
  // =============================================
  // OPTION VALIDATION
  // =============================================
  
  function resolveOption<T extends string>(
  
    value: unknown,
  
    options: readonly CommercialFilterOption<T>[],
  
    fallback: T
  
  ): T {
  
    return options.find(
  
      option => option.value === value
  
    )?.value ?? fallback;
  
  }
  
  // =============================================
  // FILTER NORMALIZATION
  // =============================================
  
  export function normalizeCommercialFilters(
  
    filters: Partial<CommercialFilterState>
  
  ): CommercialFilterState {
  
    return {
  
      transactionType: resolveOption(
  
        filters.transactionType,
  
        COMMERCIAL_TRANSACTION_OPTIONS,
  
        DEFAULT_COMMERCIAL_FILTERS.transactionType
  
      ),
  
      residenceType: resolveOption(
  
        filters.residenceType,
  
        COMMERCIAL_RESIDENCE_OPTIONS,
  
        'all'
  
      ),
  
      availability: resolveOption(
  
        filters.availability,
  
        COMMERCIAL_AVAILABILITY_OPTIONS,
  
        'all'
  
      ),
  
      minPrice: normalizeCommercialPrice(
  
        filters.minPrice
  
      ),
  
      maxPrice: normalizeCommercialPrice(
  
        filters.maxPrice
  
      ),
  
      sort: resolveOption(
  
        filters.sort,
  
        COMMERCIAL_SORT_OPTIONS,
  
        'recommended'
  
      )
  
    };
  
  }
  
  // =============================================
  // PRICE RANGE VALIDATION
  // =============================================
  
  export function isCommercialPriceRangeValid(
  
    filters: CommercialFilterState
  
  ): boolean {
  
    return (
  
      filters.minPrice === null ||
  
      filters.maxPrice === null ||
  
      filters.minPrice <= filters.maxPrice
  
    );
  
  }
  
  // =============================================
  // NUMERIC PRICE EXTRACTION
  // =============================================
  
  export function getCommercialOfferPrice(
  
    offer: PricingOffer
  
  ): number | null {
  
    return offer.price.type === 'on-request'
  
      ? null
  
      : normalizeCommercialPrice(offer.price.amount);
  
  }
  
  // =============================================
  // OFFER FILTERING
  // =============================================
  
  export function filterCommercialOffers(
  
    offers: readonly PricingOffer[],
  
    filters: CommercialFilterState
  
  ): PricingOffer[] {
  
    if (!isCommercialPriceRangeValid(filters)) {
  
      return [];
  
    }
  
    const matchingOffers = offers.filter(offer => {
  
      if (
  
        offer.transactionType !== filters.transactionType
  
      ) {
  
        return false;
  
      }
  
      if (
  
        filters.residenceType !== 'all' &&
  
        offer.residenceType !== filters.residenceType
  
      ) {
  
        return false;
  
      }
  
      if (
  
        filters.availability !== 'all' &&
  
        offer.availability.status !== filters.availability
  
      ) {
  
        return false;
  
      }
  
      const hasPriceFilter =
  
        filters.minPrice !== null ||
  
        filters.maxPrice !== null;
  
      if (!hasPriceFilter) {
  
        return true;
  
      }
  
      const amount = getCommercialOfferPrice(offer);
  
      if (amount === null) {
  
        return false;
  
      }
  
      if (
  
        filters.minPrice !== null &&
  
        amount < filters.minPrice
  
      ) {
  
        return false;
  
      }
  
      if (
  
        filters.maxPrice !== null &&
  
        amount > filters.maxPrice
  
      ) {
  
        return false;
  
      }
  
      return true;
  
    });
  
    return sortCommercialOffers(
  
      matchingOffers,
  
      filters.sort
  
    );
  
  }
  
  // =============================================
  // OFFER SORTING
  // =============================================
  
  export function sortCommercialOffers(
  
    offers: readonly PricingOffer[],
  
    sort: CommercialFilterState['sort']
  
  ): PricingOffer[] {
  
    const sortedOffers = [...offers];
  
    if (sort === 'recommended') {
  
      // Preserve the catalogue's original ordering.
  
      return sortedOffers;
  
    }
  
    return sortedOffers.sort((first, second) => {
  
      const firstPrice = getCommercialOfferPrice(first);
  
      const secondPrice = getCommercialOfferPrice(second);
  
      // Undisclosed prices always appear last.
  
      if (firstPrice === null && secondPrice === null) {
  
        return 0;
  
      }
  
      if (firstPrice === null) {
  
        return 1;
  
      }
  
      if (secondPrice === null) {
  
        return -1;
  
      }
  
      return sort === 'price-asc'
  
        ? firstPrice - secondPrice
  
        : secondPrice - firstPrice;
  
    });
  
  }
  
  // =============================================
  // URL DESERIALIZATION
  // =============================================
  
  export function commercialFiltersFromUrl(
  
    params: ParamMap
  
  ): CommercialFilterState {
  
    return {
  
      transactionType: resolveOption(
  
        params.get('transaction'),
  
        COMMERCIAL_TRANSACTION_OPTIONS,
  
        'sale'
  
      ),
  
      residenceType: resolveOption(
  
        params.get('residence'),
  
        COMMERCIAL_RESIDENCE_OPTIONS,
  
        'all'
  
      ),
  
      availability: resolveOption(
  
        params.get('availability'),
  
        COMMERCIAL_AVAILABILITY_OPTIONS,
  
        'all'
  
      ),
  
      minPrice: normalizeCommercialPrice(
  
        params.get('minPrice')
  
      ),
  
      maxPrice: normalizeCommercialPrice(
  
        params.get('maxPrice')
  
      ),
  
      sort: resolveOption(
  
        params.get('sort'),
  
        COMMERCIAL_SORT_OPTIONS,
  
        'recommended'
  
      )
  
    };
  
  }
  
  // =============================================
  // URL SERIALIZATION
  // =============================================
  
  export function commercialFiltersToUrl(
  
    filters: CommercialFilterState
  
  ): Params {
  
    return {
  
      transaction:
  
        filters.transactionType === 'sale'
  
          ? null
  
          : filters.transactionType,
  
      residence:
  
        filters.residenceType === 'all'
  
          ? null
  
          : filters.residenceType,
  
      availability:
  
        filters.availability === 'all'
  
          ? null
  
          : filters.availability,
  
      minPrice: filters.minPrice,
  
      maxPrice: filters.maxPrice,
  
      sort:
  
        filters.sort === 'recommended'
  
          ? null
  
          : filters.sort
  
    };
  
  }