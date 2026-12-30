export type AmenityCategory =
  | 'lifestyle'
  | 'wellness'
  | 'security'
  | 'convenience'
  | 'outdoor'
  | 'utilities';

export interface Amenity {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly category: AmenityCategory;

  readonly icon: string;
  readonly imageUrl?: string;

  readonly featured: boolean;
  readonly active: boolean;
  readonly sortOrder: number;
}
