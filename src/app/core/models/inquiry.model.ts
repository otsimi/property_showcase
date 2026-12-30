import {
    InquiryStatus,
    ListingPurpose
  } from '../constants/property.constants';
  
  export interface InquiryRequest {
    readonly fullName: string;
    readonly email: string;
    readonly phone: string;
  
    readonly purpose: ListingPurpose;
    readonly unitTypeId?: string;
    readonly unitId?: string;
  
    readonly message: string;
    readonly preferredContact: 'phone' | 'email' | 'whatsapp';
  
    readonly consent: boolean;
  }
  
  export interface PropertyInquiry extends InquiryRequest {
    readonly id: string;
    readonly status: InquiryStatus;
    readonly createdAt: string;
    readonly updatedAt: string;
  }
  