// =============================================
// TRANSACTION TYPES
// =============================================

export type TransactionType =
  | 'sale'
  | 'rent';

export type TransactionFilter =
  | 'all'
  | TransactionType;

// =============================================
// PRICING TYPES
// =============================================

export type PricingType =
  | 'fixed'
  | 'from'
  | 'on-request';

export type BillingPeriod =
  | 'one-time'
  | 'monthly';

// =============================================
// AVAILABILITY STATUS
// =============================================

export type AvailabilityStatus =
  | 'available'
  | 'limited'
  | 'reserved'
  | 'sold'
  | 'rented'
  | 'coming-soon'
  | 'on-request'
  | 'unavailable';

export type AvailabilityFilter =
  | 'all'
  | AvailabilityStatus;

// =============================================
// RESIDENCE CLASSIFICATION
// =============================================

export type ResidenceType =
  | 'studio'
  | 'one-bedroom'
  | 'two-bedroom'
  | 'three-bedroom';

export type ResidenceTypeFilter =
  | 'all'
  | ResidenceType;

// =============================================
// PRICE
// =============================================

export type ResidencePrice = {

  readonly currency: string;

  readonly billingPeriod: BillingPeriod;

} & (

  | {

      readonly type: 'fixed' | 'from';

      readonly amount: number;

    }

  | {

      readonly type: 'on-request';

      readonly amount?: never;

    }

);

// =============================================
// AVAILABILITY
// =============================================

export interface ResidenceAvailability {

  readonly status: AvailabilityStatus;

  readonly totalUnits?: number;

  readonly availableUnits?: number;

  readonly reservedUnits?: number;

  readonly soldUnits?: number;

  readonly rentedUnits?: number;

  readonly availableFrom?: string;

  readonly lastUpdated?: string;

}

// =============================================
// COMMERCIAL OFFER
// =============================================

export interface PricingOffer {

  readonly id: string;

  readonly residenceId?: string;

  readonly residenceType: ResidenceType;

  readonly title: string;

  readonly description?: string;

  readonly transactionType: TransactionType;

  readonly price: ResidencePrice;

  readonly availability: ResidenceAvailability;

  readonly featured: boolean;

  readonly active: boolean;

  readonly sortOrder: number;

  readonly isPreview: boolean;

}

// =============================================
// FILTER OPTION
// =============================================

export interface PricingFilterOption<T> {

  readonly value: T;

  readonly label: string;

}

// =============================================
// FILTER STATE
// =============================================

export interface PricingFilters {

  readonly transactionType: TransactionFilter;

  readonly residenceType: ResidenceTypeFilter;

  readonly availability: AvailabilityFilter;

  readonly minPrice?: number;

  readonly maxPrice?: number;

  readonly currency?: string;

}

// =============================================
// SORT OPTIONS
// =============================================

export type PricingSort =
  | 'recommended'
  | 'price-ascending'
  | 'price-descending';

// =============================================
// PRICING SUMMARY
// =============================================

export interface PricingSummary {

  readonly totalOffers: number;

  readonly saleOffers: number;

  readonly rentalOffers: number;

  readonly availableOffers: number;

  readonly featuredOffers: number;

  readonly knownAvailableUnits: number;

  readonly unknownInventoryOffers: number;

}