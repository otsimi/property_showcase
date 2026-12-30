import {
    ConnectivityHighlight,
    LocationCategory,
    LocationCategoryOption,
    LocationSectionContent,
    PointOfInterest,
    PropertyLocation
  } from '../models/location.model';
  
  import {
    DEMO_IMAGES
  } from './demo-images.constants';
  
  // =============================================
  // LOCATION CATEGORIES
  // =============================================
  
  export const LOCATION_CATEGORIES:
    readonly LocationCategoryOption[] = [
  
    {
      value: 'all',
      label: 'All Places',
      icon: 'layout-grid'
    },
  
    {
      value: 'shopping',
      label: 'Shopping',
      icon: 'shopping-bag'
    },
  
    {
      value: 'education',
      label: 'Education',
      icon: 'graduation-cap'
    },
  
    {
      value: 'healthcare',
      label: 'Healthcare',
      icon: 'hospital'
    },
  
    {
      value: 'transport',
      label: 'Transport',
      icon: 'bus'
    },
  
    {
      value: 'dining',
      label: 'Dining',
      icon: 'utensils'
    },
  
    {
      value: 'recreation',
      label: 'Recreation',
      icon: 'trees'
    },
  
    {
      value: 'business',
      label: 'Business',
      icon: 'briefcase-business'
    },
  
    {
      value: 'essential-services',
      label: 'Essential Services',
      icon: 'store'
    }
  
  ];
  
  // =============================================
  // CATEGORY LABELS
  // =============================================
  
  export const LOCATION_CATEGORY_LABELS:
    Readonly<Record<LocationCategory, string>> = {
  
    shopping: 'Shopping',
  
    education: 'Education',
  
    healthcare: 'Healthcare',
  
    transport: 'Transport',
  
    dining: 'Dining',
  
    recreation: 'Recreation',
  
    business: 'Business',
  
    'essential-services': 'Essential Services'
  
  };
  
  // =============================================
  // LOCATION PAGE CONTENT
  // =============================================
  
  export const LOCATION_CONTENT = {
  
    hero: {
  
      eyebrow: 'Exceptionally Connected',
  
      heading: 'Connected to everything',
  
      highlightedHeading: 'that matters.',
  
      description:
        'Explore the possibilities of a well-connected residential neighbourhood, where everyday convenience meets contemporary living.'
  
    },
  
    neighbourhood: {
  
      eyebrow: 'The Neighbourhood',
  
      heading: 'Everything within reach.',
  
      description:
        'Discover how shopping, education, healthcare, recreation and everyday services can complement a thoughtfully chosen residential location.'
  
    } satisfies LocationSectionContent,
  
    connectivity: {
  
      eyebrow: 'Connected Living',
  
      heading: 'A location that works for you.',
  
      description:
        'Explore the everyday advantages of accessibility, convenience and connection.'
  
    } satisfies LocationSectionContent,
  
    homepage: {
  
      eyebrow: 'Location & Connectivity',
  
      heading: 'Live closer to what matters.',
  
      description:
        'Imagine a residential experience where everyday essentials, leisure and opportunities are part of a connected neighbourhood.'
  
    } satisfies LocationSectionContent
  
  } as const;
  
  // =============================================
  // DEMONSTRATION PROPERTY LOCATION
  // =============================================
  
  export const PREVIEW_PROPERTY_LOCATION:
    PropertyLocation = {
  
    id: 'preview-property-location',
  
    title: 'Discover the Neighbourhood',
  
    description:
      'An illustrative residential neighbourhood concept showcasing the possibilities of connected urban living.',
  
    heroImage: DEMO_IMAGES.location.hero,
  
    heroImageAlt:
      'Illustrative contemporary urban architecture',
  
    neighbourhoodImage:
      DEMO_IMAGES.location.neighbourhood,
  
    neighbourhoodImageAlt:
      'Illustrative urban neighbourhood',
  
    mapZoom: 14,
  
    mapEnabled: false,
  
    directionsEnabled: false,
  
    isPreview: true
  
  };
  
  // =============================================
  // CONFIRMED PROPERTY LOCATION
  // =============================================
  
  export const CONFIRMED_PROPERTY_LOCATION:
    PropertyLocation | null = null;
  
  // =============================================
  // DEMONSTRATION POINTS OF INTEREST
  // =============================================
  
  export const PREVIEW_POINTS_OF_INTEREST:
    readonly PointOfInterest[] = [
  
    // ===========================================
    // SHOPPING
    // ===========================================
  
    {
      id: 'shopping-centre-preview',
  
      name: 'Shopping & Retail',
  
      description:
        'Explore the possibilities of convenient access to shopping centres, retail outlets and everyday essentials.',
  
      category: 'shopping',
  
      image: DEMO_IMAGES.location.shopping,
  
      imageAlt:
        'Illustrative modern shopping centre',
  
      highlights: [
        'Retail outlets',
        'Shopping centres',
        'Everyday essentials'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 1,
  
      isPreview: true
    },
  
    // ===========================================
    // EDUCATION
    // ===========================================
  
    {
      id: 'education-preview',
  
      name: 'Schools & Education',
  
      description:
        'Discover the importance of accessible educational institutions for families, students and lifelong learning.',
  
      category: 'education',
  
      image: DEMO_IMAGES.location.education,
  
      imageAlt:
        'Illustrative educational environment',
  
      highlights: [
        'Schools',
        'Learning institutions',
        'Educational opportunities'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 2,
  
      isPreview: true
    },
  
    // ===========================================
    // HEALTHCARE
    // ===========================================
  
    {
      id: 'healthcare-preview',
  
      name: 'Healthcare & Wellness',
  
      description:
        'A thoughtfully selected neighbourhood considers access to healthcare facilities, pharmacies and wellness services.',
  
      category: 'healthcare',
  
      image: DEMO_IMAGES.location.healthcare,
  
      imageAlt:
        'Illustrative modern healthcare facility',
  
      highlights: [
        'Medical facilities',
        'Pharmacies',
        'Wellness services'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 3,
  
      isPreview: true
    },
  
    // ===========================================
    // TRANSPORT
    // ===========================================
  
    {
      id: 'transport-preview',
  
      name: 'Transport & Accessibility',
  
      description:
        'Explore how transport connections and accessible road networks can support convenient everyday movement.',
  
      category: 'transport',
  
      image: DEMO_IMAGES.location.transport,
  
      imageAlt:
        'Illustrative urban transport facilities',
  
      highlights: [
        'Road connectivity',
        'Public transport',
        'Everyday commuting'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 4,
  
      isPreview: true
    },
  
    // ===========================================
    // DINING
    // ===========================================
  
    {
      id: 'dining-preview',
  
      name: 'Dining & Entertainment',
  
      description:
        'Imagine a neighbourhood complemented by welcoming cafes, restaurants and opportunities to socialise.',
  
      category: 'dining',
  
      image: DEMO_IMAGES.location.dining,
  
      imageAlt:
        'Illustrative contemporary restaurant',
  
      highlights: [
        'Restaurants',
        'Cafes',
        'Social experiences'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 5,
  
      isPreview: true
    },
  
    // ===========================================
    // RECREATION
    // ===========================================
  
    {
      id: 'recreation-preview',
  
      name: 'Parks & Recreation',
  
      description:
        'Discover the possibilities of green spaces, outdoor activities and opportunities to enjoy moments away from everyday routines.',
  
      category: 'recreation',
  
      image: DEMO_IMAGES.location.recreation,
  
      imageAlt:
        'Illustrative landscaped public park',
  
      highlights: [
        'Green spaces',
        'Outdoor activities',
        'Leisure opportunities'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 6,
  
      isPreview: true
    },
  
    // ===========================================
    // BUSINESS
    // ===========================================
  
    {
      id: 'business-preview',
  
      name: 'Business & Commercial Centres',
  
      description:
        'Explore the value of residential locations that complement professional commitments and business opportunities.',
  
      category: 'business',
  
      image: DEMO_IMAGES.location.business,
  
      imageAlt:
        'Illustrative contemporary business space',
  
      highlights: [
        'Commercial centres',
        'Professional services',
        'Business opportunities'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 7,
  
      isPreview: true
    },
  
    // ===========================================
    // ESSENTIAL SERVICES
    // ===========================================
  
    {
      id: 'essential-services-preview',
  
      name: 'Everyday Essentials',
  
      description:
        'Discover how access to supermarkets, banking services and other everyday facilities can simplify residential living.',
  
      category: 'essential-services',
  
      image: DEMO_IMAGES.location.essentialServices,
  
      imageAlt:
        'Illustrative grocery and retail facilities',
  
      highlights: [
        'Supermarkets',
        'Banking services',
        'Everyday conveniences'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 8,
  
      isPreview: true
    }
  
  ];
  
  // =============================================
  // CONFIRMED POINTS OF INTEREST
  // =============================================
  
  export const CONFIRMED_POINTS_OF_INTEREST:
    readonly PointOfInterest[] = [];
  
  // =============================================
  // CONNECTIVITY HIGHLIGHTS
  // =============================================
  
  export const PREVIEW_CONNECTIVITY_HIGHLIGHTS:
    readonly ConnectivityHighlight[] = [
  
    {
      id: 'connected-living',
  
      title: 'Connected Living',
  
      description:
        'Explore the benefits of a well-connected residential location.',
  
      icon: 'map-pin',
  
      isPreview: true
    },
  
    {
      id: 'everyday-convenience',
  
      title: 'Everyday Convenience',
  
      description:
        'Imagine essential services complementing your daily routine.',
  
      icon: 'shopping-bag',
  
      isPreview: true
    },
  
    {
      id: 'accessible-living',
  
      title: 'Accessible Living',
  
      description:
        'Discover the importance of convenient transport connections.',
  
      icon: 'route',
  
      isPreview: true
    },
  
    {
      id: 'balanced-lifestyle',
  
      title: 'A Balanced Lifestyle',
  
      description:
        'Explore opportunities for work, leisure and everyday wellbeing.',
  
      icon: 'trees',
  
      isPreview: true
    }
  
  ];
  
  export const CONFIRMED_CONNECTIVITY_HIGHLIGHTS:
    readonly ConnectivityHighlight[] = [];