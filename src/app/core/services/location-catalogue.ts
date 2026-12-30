import {
    Injectable,
    computed,
    signal
  } from '@angular/core';
  
  import {
    PROPERTY_CONFIG
  } from '../config/property.config';
  
  import {
    GeoCoordinates,
    LocationFilter,
    LocationMapMarker,
    PointOfInterest,
    PropertyLocation
  } from '../models/location.model';
  
  import {
    LOCATION_CATEGORIES,
    LOCATION_CATEGORY_LABELS,
    LOCATION_CONTENT,
    PREVIEW_PROPERTY_LOCATION,
    CONFIRMED_PROPERTY_LOCATION,
    PREVIEW_POINTS_OF_INTEREST,
    CONFIRMED_POINTS_OF_INTEREST,
    PREVIEW_CONNECTIVITY_HIGHLIGHTS,
    CONFIRMED_CONNECTIVITY_HIGHLIGHTS
  } from '../constants/location.constants';

  import {
    DEMO_MAP_CENTER,
    DEMO_MAP_MARKERS
  } from '../constants/location-map.constants';
  
  @Injectable({
    providedIn: 'root'
  })
  export class LocationCatalogue {
  
    // =============================================
    // CONFIGURATION
    // =============================================
  
    readonly previewMode =
      PROPERTY_CONFIG.development.previewMode;
  
    readonly categories = LOCATION_CATEGORIES;
  
    readonly categoryLabels =
      LOCATION_CATEGORY_LABELS;
  
    readonly content = LOCATION_CONTENT;
  
    // =============================================
    // PROPERTY LOCATION STATE
    // =============================================
  
    private readonly propertyLocationState =
      signal<PropertyLocation | null>(
  
        this.previewMode
  
          ? PREVIEW_PROPERTY_LOCATION
  
          : CONFIRMED_PROPERTY_LOCATION
  
      );
  
    readonly propertyLocation =
      this.propertyLocationState.asReadonly();
  
    // =============================================
    // POINTS OF INTEREST STATE
    // =============================================
  
    private readonly pointsState =
      signal<readonly PointOfInterest[]>(
  
        this.previewMode
  
          ? PREVIEW_POINTS_OF_INTEREST
  
          : CONFIRMED_POINTS_OF_INTEREST
  
      );
  
    readonly points =
      this.pointsState.asReadonly();
  
    // =============================================
    // ACTIVE POINTS OF INTEREST
    // =============================================
  
    readonly activePoints = computed(() =>
  
      this.points()
  
        .filter(point => point.active)
  
        .sort((a, b) => a.sortOrder - b.sortOrder)
  
    );
  
    // =============================================
    // FEATURED POINTS
    // =============================================
  
    readonly featuredPoints = computed(() =>
  
      this.activePoints()
  
        .filter(point => point.featured)
  
    );
  
    // =============================================
    // TOTAL COUNTS
    // =============================================
  
    readonly totalPoints = computed(() =>
  
      this.activePoints().length
  
    );
  
    readonly totalFeaturedPoints = computed(() =>
  
      this.featuredPoints().length
  
    );
  
    readonly hasPoints = computed(() =>
  
      this.totalPoints() > 0
  
    );
  
    // =============================================
    // CATEGORY COUNTS
    // =============================================
  
    readonly categoryCounts = computed(() => {
  
      const counts =
        new Map<LocationFilter, number>();
  
      for (const category of this.categories) {
  
        const count = category.value === 'all'
  
          ? this.totalPoints()
  
          : this.activePoints().filter(
              point =>
                point.category === category.value
            ).length;
  
        counts.set(category.value, count);
  
      }
  
      return counts;
  
    });
  
    // =============================================
    // CONNECTIVITY HIGHLIGHTS
    // =============================================
  
    readonly connectivityHighlights = computed(() =>
  
      this.previewMode
  
        ? PREVIEW_CONNECTIVITY_HIGHLIGHTS
  
        : CONFIRMED_CONNECTIVITY_HIGHLIGHTS
  
    );
  
    // =============================================
    // PROPERTY COORDINATES
    // =============================================
  
    readonly propertyCoordinates = computed(() => {
  
      const coordinates =
        this.propertyLocation()?.coordinates;
  
      return this.isValidCoordinates(coordinates)
  
        ? coordinates
  
        : null;
  
    });
  
    readonly hasPropertyCoordinates = computed(() =>
  
      this.propertyCoordinates() !== null
  
    );
  
    // =============================================
    // MAP AVAILABILITY
    // =============================================
  
    readonly mapAvailable = computed(() =>
  
      Boolean(
  
        this.propertyLocation()?.mapEnabled &&
  
        this.hasPropertyCoordinates()
  
      )
  
    );
  
    // =============================================
    // DIRECTIONS AVAILABILITY
    // =============================================
  
    readonly directionsAvailable = computed(() =>
  
      Boolean(
  
        !this.previewMode &&
  
        !this.propertyLocation()?.isPreview &&
  
        this.propertyLocation()?.directionsEnabled &&
  
        this.hasPropertyCoordinates()
  
      )
  
    );
  
    // =============================================
    // MAP MARKERS
    // =============================================
  
    readonly mapMarkers = computed<
      readonly LocationMapMarker[]
    >(() => {
  
      if (!this.mapAvailable()) {
  
        return [];
  
      }
  
      const markers: LocationMapMarker[] = [];
  
      const property = this.propertyLocation();
  
      const coordinates =
        this.propertyCoordinates();
  
      if (property && coordinates) {
  
        markers.push({
  
          id: property.id,
  
          title: property.title,
  
          coordinates,
  
          type: 'property',
  
          isPreview: property.isPreview
  
        });
  
      }
  
      for (const point of this.activePoints()) {
  
        if (
          !this.isValidCoordinates(point.coordinates)
        ) {
  
          continue;
  
        }
  
        markers.push({
  
          id: point.id,
  
          title: point.name,
  
          coordinates: point.coordinates,
  
          type: 'point-of-interest',
  
          category: point.category,
  
          isPreview: point.isPreview
  
        });
  
      }
  
      return markers;
  
    });


    // =============================================
// DEMONSTRATION MAP AVAILABILITY
// =============================================

readonly demonstrationMapAvailable =
computed(() =>

  this.previewMode &&

  !this.mapAvailable()

);

// =============================================
// DISPLAY MAP AVAILABILITY
// =============================================

readonly displayMapAvailable =
computed(() =>

  this.mapAvailable() ||

  this.demonstrationMapAvailable()

);

// =============================================
// DISPLAY MAP CENTER
// =============================================

readonly displayMapCenter =
computed<GeoCoordinates | null>(() => {

  if (this.mapAvailable()) {

    return this.propertyCoordinates();

  }

  if (
    this.demonstrationMapAvailable()
  ) {

    return DEMO_MAP_CENTER;

  }

  return null;

});

// =============================================
// DISPLAY MAP MARKERS
// =============================================

readonly displayMapMarkers =
computed<
  readonly LocationMapMarker[]
>(() => {

  if (this.mapAvailable()) {

    return this.mapMarkers();

  }

  if (
    this.demonstrationMapAvailable()
  ) {

    return DEMO_MAP_MARKERS;

  }

  return [];

});

// =============================================
// DISPLAY MAP PREVIEW STATUS
// =============================================

readonly displayMapPreview =
computed(() =>

  this.demonstrationMapAvailable() ||

  Boolean(
    this.propertyLocation()?.isPreview
  )

);

// =============================================
// FILTER DISPLAY MAP MARKERS
// =============================================

getDisplayMapMarkersByCategory(
    category: LocationFilter
  ): readonly LocationMapMarker[] {
  
    const markers =
      this.displayMapMarkers();
  
    if (category === 'all') {
  
      return markers;
  
    }
  
    return markers.filter(
  
      marker =>
  
        marker.type === 'property' ||
  
        marker.category === category
  
    );
  
  }

  // =============================================
// DISPLAY MARKER AVAILABILITY
// =============================================

hasDisplayMarker(
    id: string
  ): boolean {
  
    return this.displayMapMarkers().some(
  
      marker => marker.id === id
  
    );
  
  }
  
    // =============================================
    // FORMATTED PROPERTY ADDRESS
    // =============================================
  
    readonly formattedAddress = computed(() => {
  
      const address =
        this.propertyLocation()?.address;
  
      if (!address) {
  
        return null;
  
      }
  
      const parts = [
  
        address.street,
  
        address.neighbourhood,
  
        address.city,
  
        address.county,
  
        address.country
  
      ].filter(
  
        (part): part is string =>
  
          typeof part === 'string' &&
  
          part.trim().length > 0
  
      );
  
      const formatted = [
        ...new Set(parts.map(part => part.trim()))
      ].join(', ');
  
      return formatted || null;
  
    });
  
    // =============================================
    // GET POINTS BY CATEGORY
    // =============================================
  
    getPointsByCategory(
      category: LocationFilter
    ): readonly PointOfInterest[] {
  
      if (category === 'all') {
  
        return this.activePoints();
  
      }
  
      return this.activePoints().filter(
  
        point => point.category === category
  
      );
  
    }
  
    // =============================================
    // GET POINT BY ID
    // =============================================
  
    getPointById(
      id: string
    ): PointOfInterest | undefined {
  
      return this.activePoints().find(
  
        point => point.id === id
  
      );
  
    }
  
    // =============================================
    // GET FEATURED POINTS
    // =============================================
  
    getFeaturedPoints(
      limit = 4
    ): readonly PointOfInterest[] {
  
      return this.featuredPoints().slice(
  
        0,
  
        Math.max(0, limit)
  
      );
  
    }
  
    // =============================================
    // GET MAP MARKERS BY CATEGORY
    // =============================================
  
    getMapMarkersByCategory(
      category: LocationFilter
    ): readonly LocationMapMarker[] {
  
      if (category === 'all') {
  
        return this.mapMarkers();
  
      }
  
      return this.mapMarkers().filter(
  
        marker =>
  
          marker.type === 'property' ||
  
          marker.category === category
  
      );
  
    }
  
    // =============================================
    // COORDINATE VALIDATION
    // =============================================
  
    private isValidCoordinates(
      coordinates?: GeoCoordinates | null
    ): coordinates is GeoCoordinates {
  
      if (!coordinates) {
  
        return false;
  
      }
  
      const { latitude, longitude } =
        coordinates;
  
      return (
  
        Number.isFinite(latitude) &&
  
        Number.isFinite(longitude) &&
  
        latitude >= -90 &&
  
        latitude <= 90 &&
  
        longitude >= -180 &&
  
        longitude <= 180
  
      );
  
    }
  
  }