// =============================================
// PRICING PAGE CONTENT
// =============================================

export const PRICING_PAGE_CONTENT = {

    hero: {
  
      eyebrow: 'Your Next Chapter',
  
      heading: 'Exceptional homes. Meaningful value.',
  
      description:
        'Discover residences available for purchase and rent, with options designed to complement your lifestyle and aspirations.',
  
      actionLabel: 'Explore Availability'
  
    },
  
    introduction: {
  
      eyebrow: 'Pricing & Availability',
  
      heading: 'Find your ideal residence.',
  
      description:
        'Explore our collection of residences, compare commercial options and discover a home that aligns with your requirements.'
  
    },
  
    sale: {
  
      eyebrow: 'Property Ownership',
  
      heading: 'Make it yours.',
  
      description:
        'Discover residences for purchase and explore the possibilities of owning your next home.',
  
      actionLabel: 'Explore Sale Options'
  
    },
  
    rental: {
  
      eyebrow: 'Flexible Living',
  
      heading: 'Live on your terms.',
  
      description:
        'Explore rental residences offering comfort, convenience and flexibility for your next chapter.',
  
      actionLabel: 'Explore Rental Options'
  
    },
  
    guidance: {
  
      eyebrow: 'A Guided Experience',
  
      heading: 'Your journey starts here.',
  
      description:
        'Whether you are considering purchasing or renting, our enquiry process is designed to help you explore your options and make an informed decision.'
  
    },
  
    faq: {
  
      eyebrow: 'Helpful Information',
  
      heading: 'Frequently asked questions.',
  
      description:
        'Find answers to common questions about pricing, availability and the residence enquiry process.'
  
    }
  
  } as const;
  
  // =============================================
  // COMMERCIAL GUIDANCE
  // =============================================
  
  export const PRICING_GUIDANCE_STEPS = [
  
    {
  
      id: 'explore',
  
      number: '01',
  
      icon: 'search',
  
      heading: 'Explore Your Options',
  
      description:
        'Browse available residence types and compare purchase or rental options based on your preferences.'
  
    },
  
    {
  
      id: 'enquire',
  
      number: '02',
  
      icon: 'message',
  
      heading: 'Discuss Your Requirements',
  
      description:
        'Submit an enquiry to confirm current pricing, availability and applicable commercial terms.'
  
    },
  
    {
  
      id: 'viewing',
  
      number: '03',
  
      icon: 'calendar',
  
      heading: 'Arrange a Viewing',
  
      description:
        'Request a private viewing to experience the property and explore your preferred residence.'
  
    }
  
  ] as const;
  
  // =============================================
  // FREQUENTLY ASKED QUESTIONS
  // =============================================
  
  export const PRICING_FAQS = [
  
    {
  
      id: 'price-confirmation',
  
      question: 'Are the listed prices final?',
  
      answer:
        'Displayed prices are indicative unless explicitly confirmed. Final pricing may depend on the selected residence, floor level, specifications and applicable commercial terms.'
  
    },
  
    {
  
      id: 'availability',
  
      question: 'How can I confirm current availability?',
  
      answer:
        'Submit an enquiry for your preferred residence. Current availability and reservation status should be confirmed directly with the property representative.'
  
    },
  
    {
  
      id: 'rental-pricing',
  
      question: 'Are rental prices charged monthly?',
  
      answer:
        'Rental prices are presented as monthly amounts unless otherwise stated. Deposits, service charges and other applicable costs should be confirmed before entering into a rental agreement.'
  
    },
  
    {
  
      id: 'additional-costs',
  
      question: 'Are there additional purchase or rental costs?',
  
      answer:
        'Additional costs may include applicable taxes, legal fees, deposits, service charges or other property-related expenses. A detailed breakdown should be requested before making a commitment.'
  
    },
  
    {
  
      id: 'payment-plans',
  
      question: 'Are payment plans or financing options available?',
  
      answer:
        'Any payment plans, financing arrangements or installment options are subject to confirmation by the property representative. Submit an enquiry to discuss available arrangements.'
  
    },
  
    {
  
      id: 'viewing',
  
      question: 'Can I arrange a private property viewing?',
  
      answer:
        'Yes, you can submit a viewing request indicating your preferred residence and contact information. Viewing arrangements remain subject to confirmation.'
  
    }
  
  ] as const;