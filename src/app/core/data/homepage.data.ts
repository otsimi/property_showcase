import {
    DEMO_IMAGES
  } from '../constants/demo-images.constants';
  
  import {
    PROPERTY_CONFIG
  } from '../config/property.config';
  
  import {
    PREVIEW_FLOOR_PLANS
  } from '../constants/floor-plan.constants';
  
  import {
    ResidenceCardData,
    ResidenceGalleryImage,
    ResidenceFloorPlan
  } from '../models/residence-card.model';
  
  // =============================================
  // DEVELOPMENT PREVIEW MODE
  // =============================================
  
  const previewMode: boolean =
    PROPERTY_CONFIG.development.previewMode;

export const HOMEPAGE_CONTENT = {

    // ===========================================
    // HERO SECTION
    // ===========================================
  
    hero: {
  
      eyebrow: 'A New Standard of Living',
  
      heading: 'Exceptional homes.',
  
      highlightedHeading: 'Extraordinary living.',
  
      description:
        'Discover thoughtfully designed residences that bring together contemporary architecture, refined interiors and everyday comfort.',
  
      image: previewMode
        ? DEMO_IMAGES.property.hero
        : '/images/property/hero.webp',
  
      imageAlt: previewMode
        ? 'Illustrative apartment architecture'
        : 'Property exterior',
  
      primaryAction: {
        label: 'Explore Residences',
        path: '/residences'
      },
  
      secondaryAction: {
        label: 'Book a Viewing',
        path: '/book-viewing'
      }
  
    },
  
    // ===========================================
    // PROPERTY OVERVIEW
    // ===========================================
  
    overview: {
  
      eyebrow: 'Discover the Development',
  
      heading: 'More than a home. A way of life.',
  
      description:
        'Explore a collection of residences designed around modern living, where thoughtful spaces meet comfort and convenience.',
  
      secondaryDescription:
        'Whether you are searching for your next home or exploring property ownership opportunities, discover a space that complements your aspirations.',
  
      image: previewMode
        ? DEMO_IMAGES.property.introduction
        : '/images/property/overview.webp',
  
      imageAlt: previewMode
        ? 'Illustrative contemporary property architecture'
        : 'Property development',
  
      action: {
        label: 'Discover the Property',
        path: '/about'
      }
  
    },
  
    // ===========================================
    // FEATURED RESIDENCES
    // ===========================================
  
    residences: {
  
      eyebrow: 'The Residence Collection',
  
      heading: 'A space for every lifestyle.',
  
      description:
        'Explore apartment designs, discover their layouts and find a residence that suits your needs.'
  
    },
  
    // ===========================================
    // FEATURED AMENITIES
    // ===========================================
  
    amenities: {
  
      eyebrow: 'Beyond Your Front Door',
  
      heading: 'A lifestyle worth discovering.',
  
      description:
        'Discover the facilities and shared spaces that complement life at the property.'
  
    },
  
    // ===========================================
    // DIGITAL SHOWROOM
    // ===========================================
  
    showroom: {
  
      eyebrow: 'Step Inside',
  
      heading: 'Imagine yourself at home.',
  
      description:
        'Explore interiors, architectural details and thoughtfully designed living spaces.'
  
    },
  
    // ===========================================
    // LOCATION PREVIEW
    // ===========================================
  
    location: {
  
      eyebrow: 'Perfectly Positioned',
  
      heading: 'Discover the neighbourhood.',
  
      description:
        'Explore the surrounding neighbourhood, transport connections and nearby conveniences.'
  
    }
  
  } as const;



  // =============================================
// RESIDENCE GALLERY BUILDER
// =============================================

// =============================================
// RESIDENCE GALLERY BUILDER
// Supports studio and multi-bedroom residences
// =============================================

function createResidenceGallery(
    residenceId: string,
    images: {
      readonly livingRoom: string;
      readonly bedroom?: string;
      readonly primaryBedroom?: string;
      readonly secondaryBedroom?: string;
      readonly thirdBedroom?: string;
      readonly kitchen: string;
      readonly bathroom: string;
    }
  ): readonly ResidenceGalleryImage[] {
  
    const gallery: ResidenceGalleryImage[] = [
  
      {
        id: `${residenceId}-living-room`,
        src: images.livingRoom,
        alt: 'Illustrative contemporary living room',
        category: 'living-room'
      }
  
    ];
  
    // ===========================================
    // SINGLE BEDROOM
    // ===========================================
  
    if (images.bedroom) {
  
      gallery.push({
        id: `${residenceId}-bedroom`,
        src: images.bedroom,
        alt: 'Illustrative bedroom interior',
        category: 'bedroom'
      });
  
    }
  
    // ===========================================
    // PRIMARY BEDROOM
    // ===========================================
  
    if (images.primaryBedroom) {
  
      gallery.push({
        id: `${residenceId}-primary-bedroom`,
        src: images.primaryBedroom,
        alt: 'Illustrative primary bedroom interior',
        category: 'bedroom'
      });
  
    }
  
    // ===========================================
    // SECONDARY BEDROOM
    // ===========================================
  
    if (images.secondaryBedroom) {
  
      gallery.push({
        id: `${residenceId}-secondary-bedroom`,
        src: images.secondaryBedroom,
        alt: 'Illustrative secondary bedroom interior',
        category: 'bedroom'
      });
  
    }
  
    // ===========================================
    // THIRD BEDROOM
    // ===========================================
  
    if (images.thirdBedroom) {
  
      gallery.push({
        id: `${residenceId}-third-bedroom`,
        src: images.thirdBedroom,
        alt: 'Illustrative third bedroom interior',
        category: 'bedroom'
      });
  
    }
  
    // ===========================================
    // KITCHEN AND BATHROOM
    // ===========================================
  
    gallery.push(
  
      {
        id: `${residenceId}-kitchen`,
        src: images.kitchen,
        alt: 'Illustrative modern kitchen',
        category: 'kitchen'
      },
  
      {
        id: `${residenceId}-bathroom`,
        src: images.bathroom,
        alt: 'Illustrative bathroom interior',
        category: 'bathroom'
      }
  
    );
  
    return gallery;
  
  }
  
  // =============================================
  // RESIDENCE FLOOR PLAN BUILDER
  // =============================================
  
  function getPreviewFloorPlan(
    residenceId: string
  ): ResidenceFloorPlan | undefined {
  
    const plan = PREVIEW_FLOOR_PLANS.find(
      item => item.id === `${residenceId}-floor-plan`
    );
  
    if (!plan?.image) {
      return undefined;
    }
  
    return {
      image: plan.image,
      title: plan.title,
  
      ...(plan.documentUrl
        ? { documentUrl: plan.documentUrl }
        : {})
    };
  
  }
  
  // =============================================
// DEVELOPMENT PREVIEW RESIDENCES
// Not confirmed property inventory.
// =============================================

export const PREVIEW_RESIDENCES:
readonly ResidenceCardData[] = [

// ===========================================
// ONE BEDROOM
// ===========================================

{
  id: 'one-bedroom',

  name: 'One Bedroom',

  bedrooms: 1,

  description:
    'Discover a thoughtfully designed apartment concept that combines comfort, elegance and everyday convenience.',

  longDescription:
    'Explore an illustrative one-bedroom residence concept featuring contemporary interiors, a dedicated bedroom and thoughtfully arranged living spaces.',

  image: DEMO_IMAGES.residences.oneBedroom.cover,

  gallery: createResidenceGallery(
    'one-bedroom',
    DEMO_IMAGES.residences.oneBedroom
  ),

  floorPlan: getPreviewFloorPlan('one-bedroom'),

  availability: 'on-request',

  isPreview: true
},

// ===========================================
// TWO BEDROOM
// ===========================================

{
  id: 'two-bedroom',

  name: 'Two Bedroom',

  bedrooms: 2,

  description:
    'Discover flexible living spaces designed around contemporary lifestyles and everyday comfort.',

  longDescription:
    'Explore an illustrative two-bedroom apartment concept that balances shared living spaces with private areas for relaxation and personal comfort.',

  image: DEMO_IMAGES.residences.twoBedroom.cover,

  gallery: createResidenceGallery(
    'two-bedroom',
    DEMO_IMAGES.residences.twoBedroom
  ),

  floorPlan: getPreviewFloorPlan('two-bedroom'),

  availability: 'on-request',

  isPreview: true
},

// ===========================================
// THREE BEDROOM
// ===========================================

{
  id: 'three-bedroom',

  name: 'Three Bedroom',

  bedrooms: 3,

  description:
    'Explore a spacious apartment concept designed around modern family living.',

  longDescription:
    'Discover an illustrative three-bedroom residence concept with thoughtfully arranged interiors, generous shared spaces and dedicated private living areas.',

  image: DEMO_IMAGES.residences.threeBedroom.cover,

  gallery: createResidenceGallery(
    'three-bedroom',
    DEMO_IMAGES.residences.threeBedroom
  ),

  floorPlan: getPreviewFloorPlan('three-bedroom'),

  availability: 'on-request',

  isPreview: true
}

];
  
  
//   export const PREVIEW_AMENITIES = [
  
//     {
//       id: 'pool',
//       name: 'Swimming Pool',
//       icon: 'waves'
//     },
  
//     {
//       id: 'gym',
//       name: 'Fitness Centre',
//       icon: 'dumbbell'
//     },
  
//     {
//       id: 'security',
//       name: 'Security',
//       icon: 'shield-check'
//     },
  
//     {
//       id: 'parking',
//       name: 'Parking',
//       icon: 'car'
//     },
  
//     {
//       id: 'garden',
//       name: 'Landscaped Gardens',
//       icon: 'trees'
//     },
  
//     {
//       id: 'lift',
//       name: 'Elevator Access',
//       icon: 'arrow-up-down'
//     }
  
//   ] as const;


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
  
  