export interface NavigationItem {
    readonly label: string;
    readonly path: string;
    readonly exact?: boolean;
  }
  
  export const MAIN_NAVIGATION: readonly NavigationItem[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'About', path: '/about' },
    { label: 'Residences', path: '/residences' },
    { label: 'Showroom', path: '/showroom' },
    { label: 'Amenities', path: '/amenities' },
    { label: 'Location', path: '/location' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Contact', path: '/contact' }
  ];
  
  export const QUICK_LINKS: readonly NavigationItem[] = [
    { label: 'Explore Residences', path: '/residences' },
    { label: 'Check Availability', path: '/inquiries' },
    { label: 'Book a Viewing', path: '/book-viewing' },
    { label: 'View Showroom', path: '/showroom' }
  ];
  