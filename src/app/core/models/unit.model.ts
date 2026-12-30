import {
    ListingPurpose,
    UnitStatus
  } from '../constants/property.constants';
  
  export interface PropertyUnit {
    readonly id: string;
    readonly unitTypeId: string;
    readonly unitNumber: string;
  
    readonly block?: string;
    readonly floor: number;
    readonly orientation?: string;
  
    readonly purpose: ListingPurpose;
    readonly status: UnitStatus;
  
    readonly salePrice?: number;
    readonly monthlyRent?: number;
    readonly serviceCharge?: number;
    readonly deposit?: number;
  
    readonly currency: string;
    readonly priceOnRequest: boolean;
    readonly availableFrom?: string;
  
    readonly furnished: boolean;
    readonly featured: boolean;
    readonly active: boolean;
  
    readonly createdAt: string;
    readonly updatedAt: string;
  }
  