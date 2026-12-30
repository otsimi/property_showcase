import {
    Injectable,
    computed,
    signal
  } from '@angular/core';
  
  import {
    Amenity,
    AmenityFilter
  } from '../models/amenity.model';
  
  import {
    AMENITY_CATEGORIES,
    PREVIEW_AMENITIES
  } from '../constants/amenity.constants';
  
  import {
    PROPERTY_CONFIG
  } from '../config/property.config';
  
  @Injectable({
    providedIn: 'root'
  })
  export class AmenityCatalogue {
  
    // =============================================
    // PREVIEW CONFIGURATION
    // =============================================
  
    readonly previewMode =
      PROPERTY_CONFIG.development.previewMode;
  
    // =============================================
    // AMENITY STATE
    // =============================================
  
    private readonly amenitiesState =
      signal<readonly Amenity[]>(
  
        this.previewMode
          ? PREVIEW_AMENITIES
          : []
  
      );
  
    readonly amenities =
      this.amenitiesState.asReadonly();
  
    // =============================================
    // ACTIVE AMENITIES
    // =============================================
  
    readonly activeAmenities = computed(() =>
  
      this.amenities()
        .filter(item => item.active)
        .sort(
          (a, b) => a.sortOrder - b.sortOrder
        )
  
    );
  
    // =============================================
    // FEATURED AMENITIES
    // =============================================
  
    readonly featuredAmenities = computed(() =>
  
      this.activeAmenities()
        .filter(item => item.featured)
  
    );
  
    // =============================================
    // TOTAL AMENITIES
    // =============================================
  
    readonly totalAmenities = computed(() =>
  
      this.activeAmenities().length
  
    );
  
    // =============================================
    // AMENITIES WITH PHOTOGRAPHY
    // =============================================
  
    readonly photographedAmenities = computed(() =>
  
      this.activeAmenities()
        .filter(item => Boolean(item.imageUrl))
  
    );
  
    // =============================================
    // CATEGORY OPTIONS
    // =============================================
  
    readonly categories = AMENITY_CATEGORIES;
  
    // =============================================
    // CATEGORY COUNTS
    // =============================================
  
    readonly categoryCounts = computed(() => {
  
      const counts = new Map<AmenityFilter, number>();
  
      for (const category of this.categories) {
  
        const count = category.value === 'all'
  
          ? this.activeAmenities().length
  
          : this.activeAmenities().filter(
              item => item.category === category.value
            ).length;
  
        counts.set(category.value, count);
  
      }
  
      return counts;
  
    });
  
    // =============================================
    // FILTER AMENITIES
    // =============================================
  
    getAmenitiesByCategory(
      category: AmenityFilter
    ): readonly Amenity[] {
  
      if (category === 'all') {
  
        return this.activeAmenities();
  
      }
  
      return this.activeAmenities().filter(
        item => item.category === category
      );
  
    }
  
    // =============================================
    // FIND AMENITY
    // =============================================
  
    getAmenityById(
      id: string
    ): Amenity | undefined {
  
      return this.activeAmenities().find(
        item => item.id === id
      );
  
    }
  
  }