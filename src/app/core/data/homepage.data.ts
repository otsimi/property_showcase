export const HOMEPAGE_CONTENT = {

    hero: {
      eyebrow: 'A New Standard of Living',
  
      heading: 'Exceptional homes.',
  
      highlightedHeading: 'Extraordinary living.',
  
      description:
        'Discover thoughtfully designed residences that bring together contemporary architecture, refined interiors and everyday comfort.',
  
      image: '/images/property/hero.webp',
  
      imageAlt: 'Property exterior',
  
      primaryAction: {
        label: 'Explore Residences',
        path: '/residences'
      },
  
      secondaryAction: {
        label: 'Book a Viewing',
        path: '/book-viewing'
      }
    },
  
    overview: {
      eyebrow: 'Discover the Development',
  
      heading: 'More than a home. A way of life.',
  
      description:
        'Explore a collection of residences designed around modern living, where thoughtful spaces meet comfort and convenience.',
  
      secondaryDescription:
        'Whether you are searching for your next home or exploring property ownership opportunities, discover a space that complements your aspirations.',
  
      image: '/images/property/overview.webp',
  
      imageAlt: 'Property development',
  
      action: {
        label: 'Discover the Property',
        path: '/about'
      }
    },
  
    residences: {
      eyebrow: 'The Residence Collection',
      heading: 'A space for every lifestyle.',
      description:
        'Explore apartment designs, discover their layouts and find a residence that suits your needs.'
    },
  
    amenities: {
      eyebrow: 'Beyond Your Front Door',
      heading: 'A lifestyle worth discovering.',
      description:
        'Discover the facilities and shared spaces that complement life at the property.'
    },
  
    showroom: {
      eyebrow: 'Step Inside',
      heading: 'Imagine yourself at home.',
      description:
        'Explore interiors, architectural details and thoughtfully designed living spaces.'
    },
  
    location: {
      eyebrow: 'Perfectly Positioned',
      heading: 'Discover the neighbourhood.',
      description:
        'Explore the surrounding neighbourhood, transport connections and nearby conveniences.'
    }
  
  } as const;
  
  
  // =============================================
  // DEVELOPMENT PREVIEW DATA
  // Not confirmed property inventory.
  // =============================================
  
  export const PREVIEW_RESIDENCES = [
  
    {
      id: 'one-bedroom',
      name: 'One Bedroom',
      bedrooms: 1,
      description:
        'Explore a thoughtfully designed one-bedroom apartment concept.',
      image: '/images/residences/one-bedroom.webp'
    },
  
    {
      id: 'two-bedroom',
      name: 'Two Bedroom',
      bedrooms: 2,
      description:
        'Discover a flexible apartment concept for modern living.',
      image: '/images/residences/two-bedroom.webp'
    },
  
    {
      id: 'three-bedroom',
      name: 'Three Bedroom',
      bedrooms: 3,
      description:
        'Explore a spacious apartment concept for family living.',
      image: '/images/residences/three-bedroom.webp'
    }
  
  ] as const;
  
  
  export const PREVIEW_AMENITIES = [
  
    {
      id: 'pool',
      name: 'Swimming Pool',
      icon: 'waves'
    },
  
    {
      id: 'gym',
      name: 'Fitness Centre',
      icon: 'dumbbell'
    },
  
    {
      id: 'security',
      name: 'Security',
      icon: 'shield-check'
    },
  
    {
      id: 'parking',
      name: 'Parking',
      icon: 'car'
    },
  
    {
      id: 'garden',
      name: 'Landscaped Gardens',
      icon: 'trees'
    },
  
    {
      id: 'lift',
      name: 'Elevator Access',
      icon: 'arrow-up-down'
    }
  
  ] as const;


export const PREVIEW_SHOWROOM = [

    {
      id: 'living-room',
      title: 'Living Spaces',
      description: 'Explore contemporary living spaces.',
      image: '/images/showroom/living-room.webp'
    },
  
    {
      id: 'kitchen',
      title: 'Kitchen Designs',
      description: 'Discover thoughtfully designed kitchens.',
      image: '/images/showroom/kitchen.webp'
    },
  
    {
      id: 'bedroom',
      title: 'Bedrooms',
      description: 'Discover spaces designed for relaxation.',
      image: '/images/showroom/bedroom.webp'
    }
  
  ] as const;
  
  