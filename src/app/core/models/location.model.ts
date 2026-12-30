// =============================================
// LOCATION CATEGORIES
// =============================================

export type LocationCategory =
  | 'shopping'
  | 'education'
  | 'healthcare'
  | 'transport'
  | 'dining'
  | 'recreation'
  | 'business'
  | 'essential-services';

export type LocationFilter =
  | 'all'
  | LocationCategory;

// =============================================
// TRANSPORT MODES
// =============================================

export type TravelMode =
  | 'walking'
  | 'driving'
  | 'cycling'
  | 'public-transport';

// =============================================
// GEOGRAPHIC COORDINATES
// =============================================

export interface GeoCoordinates {

  readonly latitude: number;

  readonly longitude: number;

}

// =============================================
// PROPERTY ADDRESS
// =============================================

export interface PropertyAddress {

  readonly street?: string;

  readonly neighbourhood?: string;

  readonly city?: string;

  readonly county?: string;

  readonly country?: string;

  readonly postalCode?: string;

}

// =============================================
// LOCATION CATEGORY OPTION
// =============================================

export interface LocationCategoryOption {

  readonly value: LocationFilter;

  readonly label: string;

  readonly icon: string;

}

// =============================================
// TRAVEL ESTIMATE
// =============================================

export interface TravelEstimate {

  readonly mode: TravelMode;

  readonly distanceKm?: number;

  readonly durationMinutes?: number;

  readonly source?: string;

  readonly verifiedAt?: string;

}

// =============================================
// POINT OF INTEREST
// =============================================

export interface PointOfInterest {

  readonly id: string;

  readonly name: string;

  readonly description: string;

  readonly category: LocationCategory;

  readonly image?: string;

  readonly imageAlt?: string;

  readonly address?: PropertyAddress;

  readonly coordinates?: GeoCoordinates;

  readonly travelEstimates?:
    readonly TravelEstimate[];

  readonly websiteUrl?: string;

  readonly highlights?: readonly string[];

  readonly featured: boolean;

  readonly active: boolean;

  readonly sortOrder: number;

  readonly isPreview?: boolean;

}

// =============================================
// CONNECTIVITY HIGHLIGHT
// =============================================

export interface ConnectivityHighlight {

  readonly id: string;

  readonly title: string;

  readonly description: string;

  readonly icon: string;

  readonly isPreview?: boolean;

}

// =============================================
// PROPERTY LOCATION
// =============================================

export interface PropertyLocation {

  readonly id: string;

  readonly title: string;

  readonly description: string;

  readonly address?: PropertyAddress;

  readonly coordinates?: GeoCoordinates;

  readonly heroImage?: string;

  readonly heroImageAlt?: string;

  readonly neighbourhoodImage?: string;

  readonly neighbourhoodImageAlt?: string;

  readonly mapZoom: number;

  readonly mapEnabled: boolean;

  readonly directionsEnabled: boolean;

  readonly isPreview?: boolean;

}

// =============================================
// LOCATION MARKETING CONTENT
// =============================================

export interface LocationSectionContent {

  readonly eyebrow: string;

  readonly heading: string;

  readonly description: string;

}

// =============================================
// MAP MARKER
// =============================================

export interface LocationMapMarker {

  readonly id: string;

  readonly title: string;

  readonly coordinates: GeoCoordinates;

  readonly type: 'property' | 'point-of-interest';

  readonly category?: LocationCategory;

  readonly isPreview?: boolean;

}