export type ResidenceAvailability =
  | 'available'
  | 'limited'
  | 'reserved'
  | 'unavailable'
  | 'on-request';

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

}
