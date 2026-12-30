// =============================================
// AMENITY CATEGORIES
// =============================================

export type AmenityCategory =
  | 'lifestyle'
  | 'wellness'
  | 'security'
  | 'convenience'
  | 'outdoor'
  | 'utilities';

// =============================================
// AMENITY FILTER
// =============================================

export type AmenityFilter =
  | 'all'
  | AmenityCategory;

// =============================================
// AMENITY CATEGORY OPTION
// =============================================

export interface AmenityCategoryOption {

  readonly value: AmenityFilter;

  readonly label: string;

}

// =============================================
// AMENITY MODEL
// =============================================

export interface Amenity {

  readonly id: string;

  readonly name: string;

  readonly description: string;

  readonly category: AmenityCategory;

  readonly icon: string;

  readonly imageUrl?: string;

  readonly imageAlt?: string;

  readonly highlights?: readonly string[];

  readonly featured: boolean;

  readonly active: boolean;

  readonly sortOrder: number;

  readonly isPreview?: boolean;

}