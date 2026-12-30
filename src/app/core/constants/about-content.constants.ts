/**
 * Marketing copy and optional confirmed photography for the About page.
 * Replace concept copy and confirmed image URLs with client-approved material.
 * Preview photographs continue to come from DEMO_IMAGES.
 */
export const ABOUT_CONTENT = {
  hero: {
    eyebrow: 'About the Development',
    heading: 'A place to live, thoughtfully designed.'
  },
  overview: {
    eyebrow: 'The Property Concept',
    heading: 'Designed around everyday living.',
    description: 'Explore residence layouts, interior inspirations and the spaces that shape your everyday experience. Our property showcase brings the residential concept together so that you can make an informed choice.'
  },
  vision: {
    eyebrow: 'Architecture & Lifestyle',
    heading: 'A residential experience worth exploring.',
    description: 'Consider how the layout, interior design, amenities and surroundings could complement your lifestyle.'
  },
  pathways: [
    {
      id: 'architecture',
      title: 'Architecture & Layouts',
      description: 'Explore residence designs and architectural floor plans.',
      path: '/floor-plans',
      action: 'Explore Floor Plans'
    },
    {
      id: 'lifestyle',
      title: 'Amenities & Lifestyle',
      description: 'Discover proposed lifestyle spaces and the amenities collection.',
      path: '/amenities',
      action: 'Explore Amenities'
    },
    {
      id: 'location',
      title: 'Location & Neighbourhood',
      description: 'Learn more about the development surroundings as details become available.',
      path: '/location',
      action: 'Explore Location'
    }
  ],
  confirmedImages: {
    hero: '',
    interior: ''
  }
} as const;
