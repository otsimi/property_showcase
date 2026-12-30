import {
    GeoCoordinates,
    LocationCategory,
    LocationMapMarker
  } from '../models/location.model';
  
  // =============================================
  // MAP CONFIGURATION
  // =============================================
  
  export const LOCATION_MAP_CONFIG = {
  
    tileUrl:
      'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  
    defaultZoom: 14,
  
    minimumZoom: 3,
  
    maximumZoom: 19,
  
    focusZoom: 16,
  
    fitBoundsPadding: 45
  
  } as const;
  
  // =============================================
  // CATEGORY MARKER COLOURS
  // =============================================
  
  export const LOCATION_MARKER_COLORS:
    Readonly<Record<LocationCategory, string>> = {
  
    shopping: '#B58A43',
  
    education: '#526D91',
  
    healthcare: '#A94E50',
  
    transport: '#557C87',
  
    dining: '#A66B43',
  
    recreation: '#527366',
  
    business: '#62657D',
  
    'essential-services': '#777B48'
  
  };
  
  // =============================================
  // CATEGORY MARKER SYMBOLS
  // =============================================
  
  export const LOCATION_MARKER_SYMBOLS:
    Readonly<Record<LocationCategory, string>> = {
  
    shopping: 'S',
  
    education: 'E',
  
    healthcare: '+',
  
    transport: 'T',
  
    dining: 'D',
  
    recreation: 'R',
  
    business: 'B',
  
    'essential-services': 'U'
  
  };
  
  // =============================================
  // DEMONSTRATION MAP
  // =============================================
  // These coordinates are exclusively for testing.
  // They do not identify the actual property or
  // verified nearby facilities.
  // =============================================
  
  export const DEMO_MAP_CENTER:
    GeoCoordinates = {
  
    latitude: -1.2921,
  
    longitude: 36.8219
  
  };
  
  export const DEMO_MAP_MARKERS:
    readonly LocationMapMarker[] = [
  
    {
      id: 'demo-property',
  
      title: 'Illustrative Property Marker',
  
      coordinates: DEMO_MAP_CENTER,
  
      type: 'property',
  
      isPreview: true
    },
  
    {
      id: 'shopping-centre-preview',
  
      title: 'Sample Shopping Marker',
  
      coordinates: {
        latitude: -1.2868,
        longitude: 36.8175
      },
  
      type: 'point-of-interest',
  
      category: 'shopping',
  
      isPreview: true
    },
  
    {
      id: 'education-preview',
  
      title: 'Sample Education Marker',
  
      coordinates: {
        latitude: -1.2845,
        longitude: 36.8268
      },
  
      type: 'point-of-interest',
  
      category: 'education',
  
      isPreview: true
    },
  
    {
      id: 'healthcare-preview',
  
      title: 'Sample Healthcare Marker',
  
      coordinates: {
        latitude: -1.2978,
        longitude: 36.8156
      },
  
      type: 'point-of-interest',
  
      category: 'healthcare',
  
      isPreview: true
    },
  
    {
      id: 'transport-preview',
  
      title: 'Sample Transport Marker',
  
      coordinates: {
        latitude: -1.2910,
        longitude: 36.8310
      },
  
      type: 'point-of-interest',
  
      category: 'transport',
  
      isPreview: true
    },
  
    {
      id: 'dining-preview',
  
      title: 'Sample Dining Marker',
  
      coordinates: {
        latitude: -1.2892,
        longitude: 36.8138
      },
  
      type: 'point-of-interest',
  
      category: 'dining',
  
      isPreview: true
    },
  
    {
      id: 'recreation-preview',
  
      title: 'Sample Recreation Marker',
  
      coordinates: {
        latitude: -1.3001,
        longitude: 36.8245
      },
  
      type: 'point-of-interest',
  
      category: 'recreation',
  
      isPreview: true
    },
  
    {
      id: 'business-preview',
  
      title: 'Sample Business Marker',
  
      coordinates: {
        latitude: -1.2858,
        longitude: 36.8321
      },
  
      type: 'point-of-interest',
  
      category: 'business',
  
      isPreview: true
    },
  
    {
      id: 'essential-services-preview',
  
      title: 'Sample Essential Services Marker',
  
      coordinates: {
        latitude: -1.2951,
        longitude: 36.8292
      },
  
      type: 'point-of-interest',
  
      category: 'essential-services',
  
      isPreview: true
    }
  
  ];