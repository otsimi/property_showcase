import {
    NeighbourhoodStory,
    NeighbourhoodSectionContent
  } from '../models/neighbourhood-story.model';
  
  import {
    DEMO_IMAGES
  } from './demo-images.constants';
  
  // =============================================
  // SECTION CONTENT
  // =============================================
  
  export const NEIGHBOURHOOD_SECTION_CONTENT:
    NeighbourhoodSectionContent = {
  
      eyebrow: 'The Neighbourhood Experience',
  
      heading: 'More than a location.',
  
      description:
        'Discover the possibilities of a lifestyle shaped by convenience, connectivity, recreation and the world around you.',
  
      previewDisclosure:
        'The neighbourhood stories and photographs are illustrative concepts for demonstration. Actual facilities, accessibility and surrounding developments are subject to property confirmation.'
  
    };
  
  // =============================================
  // DEMONSTRATION STORIES
  // =============================================
  
  export const PREVIEW_NEIGHBOURHOOD_STORIES:
    readonly NeighbourhoodStory[] = [
  
      // =========================================
      // SHOPPING & CONVENIENCE
      // =========================================
  
      {
  
        id: 'everyday-convenience',
  
        eyebrow: 'Everyday Convenience',
  
        heading: 'Everything you need.',
  
        description:
          'Imagine a neighbourhood where shopping, dining and everyday services complement your daily routine. Discover the possibilities of convenient residential living.',
  
        category: 'shopping',
  
        image:
          DEMO_IMAGES.neighbourhoodMarketing.shopping,
  
        imageAlt:
          'Illustrative contemporary shopping centre',
  
        icon: 'shopping-bag',
  
        highlights: [
  
          'Shopping and retail experiences',
  
          'Dining and social opportunities',
  
          'Everyday essential services'
  
        ],
  
        actionLabel: 'Explore Shopping',
  
        featured: true,
  
        sortOrder: 1,
  
        isPreview: true
  
      },
  
      // =========================================
      // TRANSPORT & CONNECTIVITY
      // =========================================
  
      {
  
        id: 'connected-living',
  
        eyebrow: 'Connectivity & Accessibility',
  
        heading: 'Stay connected.',
  
        description:
          'A well-connected neighbourhood can make everyday journeys simpler. Explore the role of transport networks, road access and commuting options in modern residential living.',
  
        category: 'transport',
  
        image:
          DEMO_IMAGES.neighbourhoodMarketing.connectivity,
  
        imageAlt:
          'Illustrative contemporary urban transport environment',
  
        icon: 'route',
  
        highlights: [
  
          'Road network connectivity',
  
          'Public transport possibilities',
  
          'Access to commercial destinations'
  
        ],
  
        actionLabel: 'Explore Connectivity',
  
        featured: true,
  
        sortOrder: 2,
  
        isPreview: true
  
      },
  
      // =========================================
      // RECREATION
      // =========================================
  
      {
  
        id: 'outdoor-recreation',
  
        eyebrow: 'Recreation & Relaxation',
  
        heading: 'Room to breathe.',
  
        description:
          'Discover the appeal of green surroundings, outdoor recreation and spaces that encourage relaxation. A balanced lifestyle extends beyond the walls of your home.',
  
        category: 'recreation',
  
        image:
          DEMO_IMAGES.neighbourhoodMarketing.recreation,
  
        imageAlt:
          'Illustrative landscaped public park',
  
        icon: 'trees',
  
        highlights: [
  
          'Outdoor recreation opportunities',
  
          'Green spaces and walking areas',
  
          'Relaxation and leisure experiences'
  
        ],
  
        actionLabel: 'Explore Recreation',
  
        featured: true,
  
        sortOrder: 3,
  
        isPreview: true
  
      },
  
      // =========================================
      // EDUCATION
      // =========================================
  
      {
  
        id: 'learning-and-growth',
  
        eyebrow: 'Education & Growth',
  
        heading: 'A place to grow.',
  
        description:
          'Education is an important consideration when choosing a home. Explore the possibilities of a neighbourhood that supports learning, personal development and different stages of family life.',
  
        category: 'education',
  
        image:
          DEMO_IMAGES.neighbourhoodMarketing.education,
  
        imageAlt:
          'Illustrative educational institution',
  
        icon: 'graduation-cap',
  
        highlights: [
  
          'Early learning opportunities',
  
          'Primary and secondary education',
  
          'Higher education possibilities'
  
        ],
  
        actionLabel: 'Explore Education',
  
        featured: false,
  
        sortOrder: 4,
  
        isPreview: true
  
      },
  
      // =========================================
      // HEALTHCARE
      // =========================================
  
      {
  
        id: 'health-and-wellbeing',
  
        eyebrow: 'Health & Wellbeing',
  
        heading: 'Wellbeing comes first.',
  
        description:
          'Access to healthcare and wellness services is an important part of residential living. Discover the types of facilities that can support personal wellbeing and everyday peace of mind.',
  
        category: 'healthcare',
  
        image:
          DEMO_IMAGES.neighbourhoodMarketing.healthcare,
  
        imageAlt:
          'Illustrative modern healthcare facility',
  
        icon: 'heart-pulse',
  
        highlights: [
  
          'Healthcare facilities',
  
          'Personal wellness services',
  
          'Everyday health support'
  
        ],
  
        actionLabel: 'Explore Healthcare',
  
        featured: false,
  
        sortOrder: 5,
  
        isPreview: true
  
      }
  
    ];
  
  // =============================================
  // CONFIRMED PROPERTY STORIES
  // =============================================
  
  export const CONFIRMED_NEIGHBOURHOOD_STORIES:
    readonly NeighbourhoodStory[] = [];