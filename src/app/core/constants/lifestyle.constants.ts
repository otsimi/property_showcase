import {
    LifestyleStory,
    LifestyleSectionContent
  } from '../models/lifestyle.model';
  
  import {
    DEMO_IMAGES
  } from './demo-images.constants';
  
  // =============================================
  // SECTION CONTENT
  // =============================================
  
  export const LIFESTYLE_CONTENT:
    LifestyleSectionContent = {
  
    eyebrow: 'The Art of Living Well',
  
    heading: 'Life, beautifully balanced.',
  
    description:
      'Discover a lifestyle inspired by comfort, connection, wellbeing and the simple pleasures of everyday living.'
  
  };
  
  // =============================================
  // DEMONSTRATION LIFESTYLE STORIES
  // =============================================
  
  export const PREVIEW_LIFESTYLE_STORIES:
    readonly LifestyleStory[] = [
  
    // ===========================================
    // WELLNESS AND RELAXATION
    // ===========================================
  
    {
      id: 'wellness-relaxation',
  
      eyebrow: 'Wellness & Relaxation',
  
      heading: 'Make time for yourself.',
  
      description:
        'Imagine beginning your morning with an energising workout, taking a refreshing swim or simply finding a quiet moment to unwind. Explore residential wellness concepts designed around a balanced lifestyle.',
  
      image: DEMO_IMAGES.amenities.swimmingPool,
  
      imageAlt:
        'Illustrative residential swimming pool and relaxation area',
  
      icon: 'waves',
  
      highlights: [
        'Swimming and relaxation',
        'Fitness and wellbeing',
        'Moments of everyday calm'
      ],
  
      category: 'wellness',
  
      actionLabel: 'Explore Wellness',
  
      featured: true,
  
      sortOrder: 1,
  
      isPreview: true
    },
  
    // ===========================================
    // OUTDOOR LIVING
    // ===========================================
  
    {
      id: 'outdoor-living',
  
      eyebrow: 'Outdoor Living',
  
      heading: 'Closer to nature.',
  
      description:
        'Discover the possibilities of beautifully landscaped surroundings, peaceful outdoor spaces and refreshing moments in nature. Imagine a residential environment that brings greenery closer to everyday life.',
  
      image: DEMO_IMAGES.amenities.garden,
  
      imageAlt:
        'Illustrative landscaped residential garden',
  
      icon: 'trees',
  
      highlights: [
        'Landscaped surroundings',
        'Outdoor relaxation',
        'Green open spaces'
      ],
  
      category: 'outdoor',
  
      actionLabel: 'Explore Outdoor Living',
  
      featured: true,
  
      sortOrder: 2,
  
      isPreview: true
    },
  
    // ===========================================
    // SOCIAL CONNECTION
    // ===========================================
  
    {
      id: 'social-connection',
  
      eyebrow: 'Connection & Comfort',
  
      heading: 'Spaces to belong.',
  
      description:
        'A home is more than the space behind your front door. Imagine welcoming communal areas where neighbours connect, conversations unfold and shared experiences become part of everyday living.',
  
      image: DEMO_IMAGES.amenities.lounge,
  
      imageAlt:
        'Illustrative contemporary communal lounge',
  
      icon: 'sofa',
  
      highlights: [
        'Welcoming communal spaces',
        'Social interaction',
        'Comfortable surroundings'
      ],
  
      category: 'lifestyle',
  
      actionLabel: 'Explore Lifestyle',
  
      featured: false,
  
      sortOrder: 3,
  
      isPreview: true
    },
  
    // ===========================================
    // ACTIVE LIFESTYLE
    // ===========================================
  
    {
      id: 'active-lifestyle',
  
      eyebrow: 'Health & Fitness',
  
      heading: 'Find your rhythm.',
  
      description:
        'Imagine having the freedom to prioritise your wellbeing close to home. Discover fitness concepts that complement your daily routine, personal goals and active lifestyle.',
  
      image: DEMO_IMAGES.amenities.gym,
  
      imageAlt:
        'Illustrative modern residential fitness centre',
  
      icon: 'dumbbell',
  
      highlights: [
        'Active everyday living',
        'Strength and conditioning',
        'Personal wellness routines'
      ],
  
      category: 'wellness',
  
      actionLabel: 'Explore Fitness & Wellness',
  
      featured: false,
  
      sortOrder: 4,
  
      isPreview: true
    },
  
    // ===========================================
    // EVERYDAY CONVENIENCE
    // ===========================================
  
    {
      id: 'everyday-convenience',
  
      eyebrow: 'Everyday Convenience',
  
      heading: 'Living made simpler.',
  
      description:
        'Thoughtful residential design considers the practical details that shape everyday life. Explore concepts for convenient access, organised parking and comfortable movement throughout the development.',
  
      image: DEMO_IMAGES.amenities.parking,
  
      imageAlt:
        'Illustrative residential parking facilities',
  
      icon: 'car',
  
      highlights: [
        'Convenient property access',
        'Parking concepts',
        'Everyday accessibility'
      ],
  
      category: 'convenience',
  
      actionLabel: 'Explore Convenience',
  
      featured: false,
  
      sortOrder: 5,
  
      isPreview: true
    }
  
  ];