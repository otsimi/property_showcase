import {
    ShowroomItem,
    ShowroomCategoryOption,
    ShowroomCategory
  } from '../models/showroom.model';
  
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
  
  export const PREVIEW_SHOWROOM_ITEMS:
    readonly ShowroomItem[] = [
  
      {
        id: 'living-room-preview',
        title: 'Contemporary Living Spaces',
        description:
          'Explore the possibilities of comfortable, elegant and thoughtfully arranged living spaces.',
        category: 'living-room',
        isFeatured: true,
        isPreview: true
      },
  
      {
        id: 'kitchen-preview',
        title: 'Thoughtfully Designed Kitchens',
        description:
          'Discover interior concepts that bring functionality and contemporary design together.',
        category: 'kitchen',
        isFeatured: true,
        isPreview: true
      },
  
      {
        id: 'bedroom-preview',
        title: 'Private Bedroom Retreats',
        description:
          'Imagine peaceful personal spaces designed around relaxation and everyday comfort.',
        category: 'bedroom',
        isFeatured: true,
        isPreview: true
      },
  
      {
        id: 'bathroom-preview',
        title: 'Refined Bathroom Spaces',
        description:
          'Explore potential bathroom layouts and contemporary interior finishes.',
        category: 'bathroom',
        isPreview: true
      },
  
      {
        id: 'balcony-preview',
        title: 'Outdoor Living Spaces',
        description:
          'Discover the possibilities of private outdoor spaces and open-air living.',
        category: 'balcony',
        isPreview: true
      },
  
      {
        id: 'exterior-preview',
        title: 'Architectural Identity',
        description:
          'Explore the development exterior once architectural imagery becomes available.',
        category: 'exterior',
        isPreview: true
      },
  
      {
        id: 'common-area-preview',
        title: 'Shared Living Experiences',
        description:
          'Discover shared spaces and communal design concepts as property details are confirmed.',
        category: 'common-area',
        isPreview: true
      }
  
    ];
  