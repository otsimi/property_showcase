import {

    TransactionType,
    TransactionFilter,
    ResidenceType,
    ResidenceTypeFilter,
    AvailabilityStatus,
    AvailabilityFilter,
    PricingFilterOption,
    PricingFilters,
    PricingSort,
    PricingOffer
  
  } from '../models/pricing.model';
  
  // =============================================
  // COMMERCIAL CONFIGURATION
  // =============================================
  
  export const PRICING_CONFIG = {
  
    defaultCurrency: 'KES',
  
    locale: 'en-KE',
  
    currencyDisplay: 'KSh',
  
    maxFeaturedOffers: 4,
  
    priceOnRequestLabel: 'Price on request',
  
    availabilityOnRequestLabel:
      'Availability on request'
  
  } as const;
  
  // =============================================
  // TRANSACTION LABELS
  // =============================================
  
  export const TRANSACTION_LABELS:
    Readonly<Record<TransactionType, string>> = {
  
      sale: 'For Sale',
  
      rent: 'For Rent'
  
    };
  
  // =============================================
  // TRANSACTION FILTERS
  // =============================================
  
  export const TRANSACTION_FILTERS:
    readonly PricingFilterOption<TransactionFilter>[] = [
  
      { value: 'all', label: 'All Offers' },
  
      { value: 'sale', label: 'For Sale' },
  
      { value: 'rent', label: 'For Rent' }
  
    ];
  
  // =============================================
  // RESIDENCE TYPE LABELS
  // =============================================
  
  export const RESIDENCE_TYPE_LABELS:
    Readonly<Record<ResidenceType, string>> = {
  
      studio: 'Studio Residence',
  
      'one-bedroom': 'One-Bedroom Residence',
  
      'two-bedroom': 'Two-Bedroom Residence',
  
      'three-bedroom': 'Three-Bedroom Residence'
  
    };
  
  // =============================================
  // RESIDENCE FILTERS
  // =============================================
  
  export const RESIDENCE_TYPE_FILTERS:
    readonly PricingFilterOption<ResidenceTypeFilter>[] = [
  
      { value: 'all', label: 'All Residences' },
  
      { value: 'studio', label: 'Studio' },
  
      { value: 'one-bedroom', label: '1 Bedroom' },
  
      { value: 'two-bedroom', label: '2 Bedrooms' },
  
      { value: 'three-bedroom', label: '3 Bedrooms' }
  
    ];
  
  // =============================================
  // AVAILABILITY LABELS
  // =============================================
  
  export const AVAILABILITY_LABELS:
    Readonly<Record<AvailabilityStatus, string>> = {
  
      available: 'Available',
  
      limited: 'Limited Availability',
  
      reserved: 'Reserved',
  
      sold: 'Sold',
  
      rented: 'Rented',
  
      'coming-soon': 'Coming Soon',
  
      'on-request': 'Availability on Request',
  
      unavailable: 'Unavailable'
  
    };
  
  // =============================================
  // AVAILABILITY FILTERS
  // =============================================
  
  export const AVAILABILITY_FILTERS:
    readonly PricingFilterOption<AvailabilityFilter>[] = [
  
      { value: 'all', label: 'All Availability' },
  
      { value: 'available', label: 'Available' },
  
      { value: 'limited', label: 'Limited Availability' },
  
      { value: 'reserved', label: 'Reserved' },
  
      { value: 'sold', label: 'Sold' },
  
      { value: 'rented', label: 'Rented' },
  
      { value: 'coming-soon', label: 'Coming Soon' },
  
      { value: 'on-request', label: 'On Request' },
  
      { value: 'unavailable', label: 'Unavailable' }
  
    ];
  
  // =============================================
  // SORT OPTIONS
  // =============================================
  
  export const PRICING_SORT_OPTIONS:
    readonly PricingFilterOption<PricingSort>[] = [
  
      {
        value: 'recommended',
        label: 'Recommended'
      },
  
      {
        value: 'price-ascending',
        label: 'Price: Low to High'
      },
  
      {
        value: 'price-descending',
        label: 'Price: High to Low'
      }
  
    ];
  
  // =============================================
  // DEFAULT FILTERS
  // =============================================
  
  export const DEFAULT_PRICING_FILTERS:
    PricingFilters = {
  
      transactionType: 'all',
  
      residenceType: 'all',
  
      availability: 'all'
  
    };
  
  // =============================================
  // ENQUIRY-ELIGIBLE STATUSES
  // =============================================
  
  export const ENQUIRY_ELIGIBLE_STATUSES:
    readonly AvailabilityStatus[] = [
  
      'available',
  
      'limited',
  
      'coming-soon',
  
      'on-request'
  
    ];
  
  // =============================================
  // DEMONSTRATION COMMERCIAL OFFERS
  // =============================================
  
  export const PREVIEW_PRICING_OFFERS:
    readonly PricingOffer[] = [
  
      // =========================================
      // STUDIO — SALE
      // =========================================
  
      {
  
        id: 'studio-sale',
  
        residenceType: 'studio',
  
        title: 'Studio Residence',
  
        description:
          'A thoughtfully designed compact residence for contemporary living.',
  
        transactionType: 'sale',
  
        price: {
  
          type: 'from',
  
          amount: 4500000,
  
          currency: 'KES',
  
          billingPeriod: 'one-time'
  
        },
  
        availability: {
  
          status: 'available',
  
          totalUnits: 6,
  
          availableUnits: 4,
  
          reservedUnits: 1,
  
          soldUnits: 1
  
        },
  
        featured: true,
  
        active: true,
  
        sortOrder: 1,
  
        isPreview: true
  
      },
  
      // =========================================
      // ONE BEDROOM — SALE
      // =========================================
  
      {
  
        id: 'one-bedroom-sale',
        residenceId: 'one-bedroom',
  
        residenceType: 'one-bedroom',
  
        title: 'One-Bedroom Residence',
  
        description:
          'Contemporary interiors with a comfortable and functional layout.',
  
        transactionType: 'sale',
  
        price: {
  
          type: 'from',
  
          amount: 6500000,
  
          currency: 'KES',
  
          billingPeriod: 'one-time'
  
        },
  
        availability: {
  
          status: 'available',
  
          totalUnits: 10,
  
          availableUnits: 6,
  
          reservedUnits: 2,
  
          soldUnits: 2
  
        },
  
        featured: true,
  
        active: true,
  
        sortOrder: 2,
  
        isPreview: true
  
      },
  
      // =========================================
      // TWO BEDROOM — SALE
      // =========================================
  
      {
  
        id: 'two-bedroom-sale',
        residenceId: 'two-bedroom',
  
        residenceType: 'two-bedroom',
  
        title: 'Two-Bedroom Residence',
  
        description:
          'Generous living spaces designed around comfort and flexibility.',
  
        transactionType: 'sale',
  
        price: {
  
          type: 'from',
  
          amount: 9500000,
  
          currency: 'KES',
  
          billingPeriod: 'one-time'
  
        },
  
        availability: {
  
          status: 'limited',
  
          totalUnits: 8,
  
          availableUnits: 3,
  
          reservedUnits: 2,
  
          soldUnits: 3
  
        },
  
        featured: true,
  
        active: true,
  
        sortOrder: 3,
  
        isPreview: true
  
      },
  
      // =========================================
      // THREE BEDROOM — SALE
      // =========================================
  
      {
  
        id: 'three-bedroom-sale',
        residenceId: 'three-bedroom',
  
        residenceType: 'three-bedroom',
  
        title: 'Three-Bedroom Residence',
  
        description:
          'An expansive residential concept for refined family living.',
  
        transactionType: 'sale',
  
        price: {
  
          type: 'from',
  
          amount: 14500000,
  
          currency: 'KES',
  
          billingPeriod: 'one-time'
  
        },
  
        availability: {
  
          status: 'limited',
  
          totalUnits: 6,
  
          availableUnits: 2,
  
          reservedUnits: 2,
  
          soldUnits: 2
  
        },
  
        featured: true,
  
        active: true,
  
        sortOrder: 4,
  
        isPreview: true
  
      },
  
      // =========================================
      // STUDIO — RENT
      // =========================================
  
      {
  
        id: 'studio-rent',
  
        residenceType: 'studio',
  
        title: 'Studio Residence',
  
        transactionType: 'rent',
  
        price: {
  
          type: 'fixed',
  
          amount: 35000,
  
          currency: 'KES',
  
          billingPeriod: 'monthly'
  
        },
  
        availability: {
  
          status: 'available',
  
          totalUnits: 4,
  
          availableUnits: 2,
  
          rentedUnits: 2
  
        },
  
        featured: false,
  
        active: true,
  
        sortOrder: 5,
  
        isPreview: true
  
      },
  
      // =========================================
      // ONE BEDROOM — RENT
      // =========================================
  
      {
  
        id: 'one-bedroom-rent',
        residenceId: 'one-bedroom',
  
        residenceType: 'one-bedroom',
  
        title: 'One-Bedroom Residence',
  
        transactionType: 'rent',
  
        price: {
  
          type: 'fixed',
  
          amount: 55000,
  
          currency: 'KES',
  
          billingPeriod: 'monthly'
  
        },
  
        availability: {
  
          status: 'available',
  
          totalUnits: 6,
  
          availableUnits: 3,
  
          reservedUnits: 1,
  
          rentedUnits: 2
  
        },
  
        featured: false,
  
        active: true,
  
        sortOrder: 6,
  
        isPreview: true
  
      },
  
      // =========================================
      // TWO BEDROOM — RENT
      // =========================================
  
      {
  
        id: 'two-bedroom-rent',
        residenceId: 'two-bedroom',
  
        residenceType: 'two-bedroom',
  
        title: 'Two-Bedroom Residence',
  
        transactionType: 'rent',
  
        price: {
  
          type: 'fixed',
  
          amount: 85000,
  
          currency: 'KES',
  
          billingPeriod: 'monthly'
  
        },
  
        availability: {
  
          status: 'reserved',
  
          totalUnits: 4,
  
          availableUnits: 0,
  
          reservedUnits: 4
  
        },
  
        featured: false,
  
        active: true,
  
        sortOrder: 7,
  
        isPreview: true
  
      },
  
      // =========================================
      // THREE BEDROOM — RENT
      // =========================================
  
      {
  
        id: 'three-bedroom-rent',
        residenceId: 'three-bedroom',
  
        residenceType: 'three-bedroom',
  
        title: 'Three-Bedroom Residence',
  
        transactionType: 'rent',
  
        price: {
  
          type: 'on-request',
  
          currency: 'KES',
  
          billingPeriod: 'monthly'
  
        },
  
        availability: {
  
          status: 'on-request'
  
        },
  
        featured: false,
  
        active: true,
  
        sortOrder: 8,
  
        isPreview: true
  
      }
  
    ];
  
  // =============================================
  // CONFIRMED COMMERCIAL OFFERS
  // =============================================
  
  export const CONFIRMED_PRICING_OFFERS:
    readonly PricingOffer[] = [];