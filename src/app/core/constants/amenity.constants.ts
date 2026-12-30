import {
    Amenity,
    AmenityCategory,
    AmenityCategoryOption
  } from '../models/amenity.model';
  
  import {
    DEMO_IMAGES
  } from './demo-images.constants';
  
  // =============================================
  // AMENITY CATEGORY FILTERS
  // =============================================
  
  export const AMENITY_CATEGORIES:
    readonly AmenityCategoryOption[] = [
  
    { value: 'all', label: 'All Amenities' },
  
    { value: 'lifestyle', label: 'Lifestyle' },
  
    { value: 'wellness', label: 'Health & Wellness' },
  
    { value: 'outdoor', label: 'Outdoor Living' },
  
    { value: 'security', label: 'Safety & Security' },
  
    { value: 'convenience', label: 'Convenience' },
  
    { value: 'utilities', label: 'Essential Services' }
  
  ];
  
  // =============================================
  // CATEGORY LABELS
  // =============================================
  
  export const AMENITY_CATEGORY_LABELS:
    Readonly<Record<AmenityCategory, string>> = {
  
    lifestyle: 'Lifestyle',
  
    wellness: 'Health & Wellness',
  
    outdoor: 'Outdoor Living',
  
    security: 'Safety & Security',
  
    convenience: 'Convenience',
  
    utilities: 'Essential Services'
  
  };
  
  // =============================================
  // DEMONSTRATION AMENITIES
  // Not confirmed property facilities.
  // =============================================
  
  export const PREVIEW_AMENITIES:
    readonly Amenity[] = [
  
    // ===========================================
    // SWIMMING POOL
    // ===========================================
  
    {
      id: 'pool',
  
      name: 'Swimming Pool',
  
      description:
        'Imagine unwinding beside a beautifully designed swimming pool, offering a refreshing escape from everyday life.',
  
      category: 'wellness',
  
      icon: 'waves',
  
      imageUrl: DEMO_IMAGES.amenities.swimmingPool,
  
      imageAlt: 'Illustrative residential swimming pool',
  
      highlights: [
        'Relaxation and recreation',
        'Poolside leisure',
        'Outdoor wellness'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 1,
  
      isPreview: true
    },
  
    // ===========================================
    // FITNESS CENTRE
    // ===========================================
  
    {
      id: 'gym',
  
      name: 'Fitness Centre',
  
      description:
        'Discover the convenience of a dedicated fitness space designed to complement an active and balanced lifestyle.',
  
      category: 'wellness',
  
      icon: 'dumbbell',
  
      imageUrl: DEMO_IMAGES.amenities.gym,
  
      imageAlt: 'Illustrative residential fitness centre',
  
      highlights: [
        'Cardiovascular training',
        'Strength and conditioning',
        'Everyday fitness'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 2,
  
      isPreview: true
    },
  
    // ===========================================
    // LANDSCAPED GARDENS
    // ===========================================
  
    {
      id: 'garden',
  
      name: 'Landscaped Gardens',
  
      description:
        'Explore the possibility of peaceful outdoor spaces where greenery and thoughtful landscaping create a welcoming residential environment.',
  
      category: 'outdoor',
  
      icon: 'trees',
  
      imageUrl: DEMO_IMAGES.amenities.garden,
  
      imageAlt: 'Illustrative landscaped residential garden',
  
      highlights: [
        'Green open spaces',
        'Outdoor relaxation',
        'Natural surroundings'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 3,
  
      isPreview: true
    },
  
    // ===========================================
    // RESIDENTS' LOUNGE
    // ===========================================
  
    {
      id: 'lounge',
  
      name: "Residents' Lounge",
  
      description:
        'Imagine an elegantly appointed communal space for relaxation, conversation and connecting with neighbours.',
  
      category: 'lifestyle',
  
      icon: 'sofa',
  
      imageUrl: DEMO_IMAGES.amenities.lounge,
  
      imageAlt: 'Illustrative residents lounge interior',
  
      highlights: [
        'Comfortable seating',
        'Social interaction',
        'Shared relaxation spaces'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 4,
  
      isPreview: true
    },
  
    // ===========================================
    // PARKING
    // ===========================================
  
    {
      id: 'parking',
  
      name: 'Parking Facilities',
  
      description:
        'Explore parking concepts designed to complement convenient access to residential spaces.',
  
      category: 'convenience',
  
      icon: 'car',
  
      imageUrl: DEMO_IMAGES.amenities.parking,
  
      imageAlt: 'Illustrative parking facilities',
  
      highlights: [
        'Vehicle accessibility',
        'Convenient parking',
        'Organised circulation'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 5,
  
      isPreview: true
    },
  
    // ===========================================
    // SECURITY
    // ===========================================
  
    {
      id: 'security',
  
      name: 'Safety & Security',
  
      description:
        'Explore residential security concepts that prioritise peace of mind and a welcoming living environment.',
  
      category: 'security',
  
      icon: 'shield-check',
  
      highlights: [
        'Access control concepts',
        'Residential safety',
        'Security infrastructure'
      ],
  
      featured: true,
  
      active: true,
  
      sortOrder: 6,
  
      isPreview: true
    },
  
    // ===========================================
    // ELEVATOR ACCESS
    // ===========================================
  
    {
      id: 'lift',
  
      name: 'Elevator Access',
  
      description:
        'Discover convenient vertical access concepts designed to support comfortable movement throughout the development.',
  
      category: 'convenience',
  
      icon: 'arrow-up-down',
  
      highlights: [
        'Vertical accessibility',
        'Convenient floor access',
        'Everyday mobility'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 7,
  
      isPreview: true
    },
  
    // ===========================================
    // CHILDREN'S PLAY AREA
    // ===========================================
  
    {
      id: 'play-area',
  
      name: "Children's Play Area",
  
      description:
        'Imagine dedicated recreational spaces that encourage play, creativity and family-friendly living.',
  
      category: 'outdoor',
  
      icon: 'baby',
  
      highlights: [
        'Family-friendly recreation',
        'Outdoor activities',
        'Social play spaces'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 8,
  
      isPreview: true
    },
  
    // ===========================================
    // ESSENTIAL SERVICES
    // ===========================================
  
    {
      id: 'essential-services',
  
      name: 'Essential Services',
  
      description:
        'Explore supporting infrastructure concepts designed around the practical needs of everyday residential living.',
  
      category: 'utilities',
  
      icon: 'zap',
  
      highlights: [
        'Water supply infrastructure',
        'Power infrastructure',
        'Building services'
      ],
  
      featured: false,
  
      active: true,
  
      sortOrder: 9,
  
      isPreview: true
    }
  
  ];