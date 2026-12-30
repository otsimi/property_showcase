export type ResidenceAvailability =
  | 'available'
  | 'limited'
  | 'reserved'
  | 'unavailable'
  | 'on-request';

export interface ResidenceGalleryImage {

  readonly id: string;

  readonly src: string;

  readonly alt: string;

  readonly category:
    | 'living-room'
    | 'kitchen'
    | 'bedroom'
    | 'bathroom'
    | 'balcony'
    | 'exterior'
    | 'other';

}

export interface ResidenceFloorPlan {

  readonly image: string;

  readonly title: string;

  readonly documentUrl?: string;

}

export interface ResidenceCardData {

  readonly id: string;

  readonly name: string;

  readonly description: string;

  readonly image: string;

  readonly bedrooms: number;

  readonly bathrooms?: number;

  readonly floorArea?: number;

  readonly salePrice?: number;

  readonly monthlyRent?: number;

  readonly availability: ResidenceAvailability;

  readonly isPreview?: boolean;

  // Extended residence details

  readonly longDescription?: string;

  readonly gallery?: readonly ResidenceGalleryImage[];

  readonly floorPlan?: ResidenceFloorPlan;

  readonly features?: readonly string[];

  readonly parkingSpaces?: number;

  readonly balcony?: boolean;

  readonly furnished?: boolean;

}
