import {
    AvailabilityStatus,
    ResidenceType
  } from './pricing.model';
  
  // =============================================
  // FILTER TYPES
  // =============================================
  
  export type CommercialTransactionFilter =
    'sale' | 'rent';
  
  export type CommercialResidenceFilter =
    'all' | ResidenceType;
  
  export type CommercialAvailabilityFilter =
    'all' | AvailabilityStatus;
  
  export type CommercialSortOption =
    | 'recommended'
    | 'price-asc'
    | 'price-desc';
  
  // =============================================
  // FILTER STATE
  // =============================================
  
  export interface CommercialFilterState {
  
    readonly transactionType:
      CommercialTransactionFilter;
  
    readonly residenceType:
      CommercialResidenceFilter;
  
    readonly availability:
      CommercialAvailabilityFilter;
  
    readonly minPrice: number | null;
  
    readonly maxPrice: number | null;
  
    readonly sort: CommercialSortOption;
  
  }
  
  // =============================================
  // FILTER OPTIONS
  // =============================================
  
  export interface CommercialFilterOption<T> {
  
    readonly value: T;
  
    readonly label: string;
  
  }