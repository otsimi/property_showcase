export const PROPERTY_CONFIG = {

    identity: {
      name: 'Property Showcase',
      shortName: 'Residences',
      tagline: 'Exceptional Living. Thoughtfully Designed.',
      description:
        'Discover contemporary residences designed for comfort, elegance and modern living.',
      logo: '',
      establishedYear: null
    },
  
    location: {
      address: '',
      neighbourhood: '',
      city: '',
      country: 'Kenya',
      latitude: null,
      longitude: null,
      googleMapsUrl: ''
    },
  
    contact: {
      phone: '',
      whatsapp: '',
      email: '',
      officeAddress: '',
      officeHours: ''
    },
  
    social: {
      facebook: '',
      instagram: '',
      linkedin: '',
      youtube: '',
      tiktok: ''
    },
  
    pricing: {
      currency: 'KES',
      locale: 'en-KE',
      saleEnabled: true,
      rentalEnabled: true
    },
  
    features: {
      showroomEnabled: true,
      virtualToursEnabled: false,
      inquiriesEnabled: true,
      viewingBookingsEnabled: true,
      whatsappEnabled: false,
      paymentPlansEnabled: false,
      availabilityEnabled: true,
      brochureDownloadEnabled: false
    },

    development: {
      previewMode: true
    },
  
    seo: {
      siteUrl: '',
      defaultTitle: 'Property Showcase | Exceptional Residences',
      defaultDescription:
        'Explore contemporary apartments, floor plans, property amenities, pricing and availability.',
      defaultImage: ''
    }
  
  } as const;
  