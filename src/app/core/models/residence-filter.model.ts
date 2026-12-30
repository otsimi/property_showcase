import {
    ResidenceAvailability
  } from './residence-card.model';
  
  export type ResidencePurpose =
    | 'all'
    | 'buy'
    | 'rent';
  
  export type ResidenceSort =
    | 'default'
    | 'bedrooms-asc'
    | 'bedrooms-desc'
    | 'price-asc'
    | 'price-desc';
  
  export interface ResidenceFilters {
  
    readonly purpose: ResidencePurpose;
  
    readonly bedrooms: number | null;
  
    readonly availability:
      ResidenceAvailability | 'all';
  
    readonly minPrice: number | null;
  
    readonly maxPrice: number | null;
  
    readonly sort: ResidenceSort;
  
  }
  
  export const DEFAULT_RESIDENCE_FILTERS:
    ResidenceFilters = {
  
      purpose: 'all',
  
      bedrooms: null,
  
      availability: 'all',
  
      minPrice: null,
  
      maxPrice: null,
  
      sort: 'default'
  
    };
  