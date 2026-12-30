import {
    CommercialFilterState,
    CommercialFilterOption,
    CommercialTransactionFilter,
    CommercialResidenceFilter,
    CommercialAvailabilityFilter,
    CommercialSortOption
  } from '../models/pricing-filter.model';
  
  // =============================================
  // DEFAULT FILTER STATE
  // =============================================
  
  export const DEFAULT_COMMERCIAL_FILTERS:
    CommercialFilterState = {
  
      transactionType: 'sale',
  
      residenceType: 'all',
  
      availability: 'all',
  
      minPrice: null,
  
      maxPrice: null,
  
      sort: 'recommended'
  
    };
  
  // =============================================
  // TRANSACTION OPTIONS
  // =============================================
  
  export const COMMERCIAL_TRANSACTION_OPTIONS:
    readonly CommercialFilterOption<
      CommercialTransactionFilter
    >[] = [
  
      {
        value: 'sale',
        label: 'For Sale'
      },
  
      {
        value: 'rent',
        label: 'For Rent'
      }
  
    ];
  
  // =============================================
  // RESIDENCE OPTIONS
  // =============================================
  
  export const COMMERCIAL_RESIDENCE_OPTIONS:
    readonly CommercialFilterOption<
      CommercialResidenceFilter
    >[] = [
  
      {
        value: 'all',
        label: 'All Residences'
      },
  
      {
        value: 'studio',
        label: 'Studio'
      },
  
      {
        value: 'one-bedroom',
        label: 'One Bedroom'
      },
  
      {
        value: 'two-bedroom',
        label: 'Two Bedrooms'
      },
  
      {
        value: 'three-bedroom',
        label: 'Three Bedrooms'
      }
  
    ];
  
  // =============================================
  // AVAILABILITY OPTIONS
  // =============================================
  
  export const COMMERCIAL_AVAILABILITY_OPTIONS:
    readonly CommercialFilterOption<
      CommercialAvailabilityFilter
    >[] = [
  
      {
        value: 'all',
        label: 'All Statuses'
      },
  
      {
        value: 'available',
        label: 'Available'
      },
  
      {
        value: 'limited',
        label: 'Limited Availability'
      },
  
      {
        value: 'reserved',
        label: 'Reserved'
      },
  
      {
        value: 'sold',
        label: 'Sold'
      },
  
      {
        value: 'rented',
        label: 'Rented'
      },
  
      {
        value: 'coming-soon',
        label: 'Coming Soon'
      },
  
      {
        value: 'on-request',
        label: 'Availability on Request'
      },
  
      {
        value: 'unavailable',
        label: 'Unavailable'
      }
  
    ];
  
  // =============================================
  // SORTING OPTIONS
  // =============================================
  
  export const COMMERCIAL_SORT_OPTIONS:
    readonly CommercialFilterOption<
      CommercialSortOption
    >[] = [
  
      {
        value: 'recommended',
        label: 'Recommended'
      },
  
      {
        value: 'price-asc',
        label: 'Price: Low to High'
      },
  
      {
        value: 'price-desc',
        label: 'Price: High to Low'
      }
  
    ];