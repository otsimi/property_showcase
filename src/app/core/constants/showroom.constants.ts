import {
    ShowroomItem,
    ShowroomCategoryOption,
    ShowroomCategory
  } from '../models/showroom.model';
  
  import {
    DEMO_IMAGES
  } from './demo-images.constants';
  
  // =========================================
  // SHOWROOM CATEGORIES
  // =========================================
  
  export const SHOWROOM_CATEGORIES:
    readonly ShowroomCategoryOption[] = [
  
      {
        value: 'all',
        label: 'All Spaces'
      },
      {
        value: 'living-room',
        label: 'Living Rooms'
      },
      {
        value: 'kitchen',
        label: 'Kitchens'
      },
      {
        value: 'bedroom',
        label: 'Bedrooms'
      },
      {
        value: 'bathroom',
        label: 'Bathrooms'
      },
      {
        value: 'balcony',
        label: 'Balconies'
      },
      {
        value: 'exterior',
        label: 'Exteriors'
      },
      {
        value: 'common-area',
        label: 'Common Areas'
      }
  
    ];
  
  // =========================================
  // CATEGORY LABELS
  // =========================================
  
  export const SHOWROOM_CATEGORY_LABELS:
    Readonly<Record<ShowroomCategory, string>> = {
  
      'living-room': 'Living Room',
      'kitchen': 'Kitchen',
      'bedroom': 'Bedroom',
      'bathroom': 'Bathroom',
      'balcony': 'Balcony',
      'exterior': 'Exterior',
      'common-area': 'Common Area'
  
    };
  
  // =========================================
  // DEMONSTRATION SHOWROOM COLLECTION
  // =========================================
  
  export const PREVIEW_SHOWROOM_ITEMS:
    readonly ShowroomItem[] = [
  
      // =====================================
      // LIVING ROOMS
      // =====================================
  
      {
        id: 'living-room-preview',
  
        title: 'Contemporary Living Spaces',
  
        description:
          'Explore elegant living concepts featuring contemporary interiors, natural lighting and thoughtfully selected finishes.',
  
        category: 'living-room',
  
        image: DEMO_IMAGES.livingRoom.primary,
  
        images: [
  
          {
            id: 'living-01',
            src: DEMO_IMAGES.livingRoom.primary,
            alt: 'Contemporary residential interior concept',
            caption: 'Contemporary living design inspiration'
          },
  
          {
            id: 'living-02',
            src: DEMO_IMAGES.livingRoom.secondary,
            alt: 'Alternative residential interior concept',
            caption: 'Warm and sophisticated interior inspiration'
          },
  
          {
            id: 'living-03',
            src: DEMO_IMAGES.livingRoom.tertiary,
            alt: 'Modern residential design concept',
            caption: 'Elegant everyday living inspiration'
          }
  
        ],
  
        isFeatured: true,
        isPreview: true
  
      },
  
      // =====================================
      // KITCHENS
      // =====================================
  
      {
        id: 'kitchen-preview',
  
        title: 'Thoughtfully Designed Kitchens',
  
        description:
          'Discover kitchen design concepts that combine functionality, refined finishes and contemporary styling.',
  
        category: 'kitchen',
  
        image: DEMO_IMAGES.kitchen.primary,
  
        images: [
  
          {
            id: 'kitchen-01',
            src: DEMO_IMAGES.kitchen.primary,
            alt: 'Kitchen design inspiration',
            caption: 'Contemporary kitchen concept'
          },
  
          {
            id: 'kitchen-02',
            src: DEMO_IMAGES.kitchen.secondary,
            alt: 'Alternative kitchen design inspiration',
            caption: 'Functional kitchen design concept'
          },
  
          {
            id: 'kitchen-03',
            src: DEMO_IMAGES.kitchen.tertiary,
            alt: 'Residential design inspiration',
            caption: 'Contemporary residential finishes'
          }
  
        ],
  
        isFeatured: true,
        isPreview: true
  
      },
  
      // =====================================
      // BEDROOMS
      // =====================================
  
      {
        id: 'bedroom-preview',
  
        title: 'Private Bedroom Retreats',
  
        description:
          'Imagine peaceful personal spaces designed around relaxation, privacy and everyday comfort.',
  
        category: 'bedroom',
  
        image: DEMO_IMAGES.bedroom.primary,
  
        images: [
  
          {
            id: 'bedroom-01',
            src: DEMO_IMAGES.bedroom.primary,
            alt: 'Contemporary bedroom design concept',
            caption: 'Elegant bedroom inspiration'
          },
  
          {
            id: 'bedroom-02',
            src: DEMO_IMAGES.bedroom.secondary,
            alt: 'Modern bedroom interior concept',
            caption: 'A peaceful personal retreat'
          },
  
          {
            id: 'bedroom-03',
            src: DEMO_IMAGES.bedroom.tertiary,
            alt: 'Comfortable bedroom design inspiration',
            caption: 'Comfort and understated elegance'
          }
  
        ],
  
        isFeatured: true,
        isPreview: true
  
      },
  
      // =====================================
      // BATHROOMS
      // =====================================
  
      {
        id: 'bathroom-preview',
  
        title: 'Refined Bathroom Spaces',
  
        description:
          'Explore contemporary bathroom concepts with elegant finishes, functional layouts and a refined atmosphere.',
  
        category: 'bathroom',
  
        image: DEMO_IMAGES.bathroom.primary,
  
        images: [
  
          {
            id: 'bathroom-01',
            src: DEMO_IMAGES.bathroom.primary,
            alt: 'Contemporary bathroom design',
            caption: 'Refined bathroom inspiration'
          },
  
          {
            id: 'bathroom-02',
            src: DEMO_IMAGES.bathroom.secondary,
            alt: 'Alternative bathroom design concept',
            caption: 'Contemporary bathroom finishes'
          }
  
        ],
  
        isPreview: true
  
      },
  
      // =====================================
      // BALCONIES
      // =====================================
  
      {
        id: 'balcony-preview',
  
        title: 'Outdoor Living Spaces',
  
        description:
          'Discover design possibilities for private balconies, natural light and relaxed open-air living.',
  
        category: 'balcony',
  
        image: DEMO_IMAGES.balcony.primary,
  
        images: [
  
          {
            id: 'balcony-01',
            src: DEMO_IMAGES.balcony.primary,
            alt: 'Residential lifestyle inspiration',
            caption: 'Indoor and outdoor living inspiration'
          },
  
          {
            id: 'balcony-02',
            src: DEMO_IMAGES.balcony.secondary,
            alt: 'Contemporary residential concept',
            caption: 'Residential lifestyle design concept'
          }
  
        ],
  
        isPreview: true
  
      },
  
      // =====================================
      // EXTERIORS
      // =====================================
  
      {
        id: 'exterior-preview',
  
        title: 'Architectural Identity',
  
        description:
          'Explore architectural inspiration for a contemporary residential development with a distinctive visual identity.',
  
        category: 'exterior',
  
        image: DEMO_IMAGES.exterior.secondary,
  
        images: [
  
          {
            id: 'exterior-01',
            src: DEMO_IMAGES.exterior.secondary,
            alt: 'Contemporary building architecture',
            caption: 'Architectural design inspiration'
          },
  
          {
            id: 'exterior-02',
            src: DEMO_IMAGES.exterior.tertiary,
            alt: 'Contemporary residential architecture',
            caption: 'Modern residential design concept'
          }
  
        ],
  
        isPreview: true
  
      },
  
      // =====================================
      // COMMON AREAS
      // =====================================
  
      {
        id: 'common-area-preview',
  
        title: 'Shared Living Experiences',
  
        description:
          'Discover inspiration for welcoming shared spaces, refined communal interiors and a connected residential lifestyle.',
  
        category: 'common-area',
  
        image: DEMO_IMAGES.commonArea.primary,
  
        images: [
  
          {
            id: 'common-01',
            src: DEMO_IMAGES.commonArea.primary,
            alt: 'Shared interior design inspiration',
            caption: 'Welcoming shared space concept'
          },
  
          {
            id: 'common-02',
            src: DEMO_IMAGES.commonArea.secondary,
            alt: 'Contemporary communal design inspiration',
            caption: 'Refined communal interior concept'
          },
  
          {
            id: 'common-03',
            src: DEMO_IMAGES.commonArea.tertiary,
            alt: 'Residential lounge design inspiration',
            caption: 'Comfortable shared living inspiration'
          }
  
        ],
  
        isPreview: true
  
      }
  
    ];
  