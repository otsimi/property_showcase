export const UNIT_CATEGORIES = {
    STUDIO: 'studio',
    ONE_BEDROOM: 'one-bedroom',
    TWO_BEDROOM: 'two-bedroom',
    THREE_BEDROOM: 'three-bedroom',
    FOUR_BEDROOM: 'four-bedroom',
    PENTHOUSE: 'penthouse',
    DUPLEX: 'duplex'
  } as const;
  
  export const UNIT_STATUS = {
    AVAILABLE: 'available',
    RESERVED: 'reserved',
    SOLD: 'sold',
    OCCUPIED: 'occupied',
    UNAVAILABLE: 'unavailable'
  } as const;
  
  export const LISTING_PURPOSE = {
    SALE: 'sale',
    RENT: 'rent',
    BOTH: 'both'
  } as const;
  
  export const INQUIRY_STATUS = {
    NEW: 'new',
    CONTACTED: 'contacted',
    IN_PROGRESS: 'in-progress',
    CLOSED: 'closed'
  } as const;
  
  export const VIEWING_STATUS = {
    PENDING: 'pending',
    CONFIRMED: 'confirmed',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
  } as const;
  
  export type UnitCategory =
    typeof UNIT_CATEGORIES[keyof typeof UNIT_CATEGORIES];
  
  export type UnitStatus =
    typeof UNIT_STATUS[keyof typeof UNIT_STATUS];
  
  export type ListingPurpose =
    typeof LISTING_PURPOSE[keyof typeof LISTING_PURPOSE];
  
  export type InquiryStatus =
    typeof INQUIRY_STATUS[keyof typeof INQUIRY_STATUS];
  
  export type ViewingStatus =
    typeof VIEWING_STATUS[keyof typeof VIEWING_STATUS];
  