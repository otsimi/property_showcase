import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowUpRight,
  Instagram,
  Facebook,
  Linkedin,
  Youtube
} from 'lucide-angular';

import {
  PROPERTY_CONFIG
} from '../../core/config/property.config';

@Component({
  selector: 'app-footer',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {

  readonly property = PROPERTY_CONFIG;

  readonly currentYear = new Date().getFullYear();

  readonly Building2 = Building2;
  readonly MapPin = MapPin;
  readonly Phone = Phone;
  readonly Mail = Mail;
  readonly Clock = Clock;
  readonly ArrowUpRight = ArrowUpRight;

  readonly exploreLinks = [

    { label: 'About the Property', path: '/about' },
    { label: 'Our Residences', path: '/residences' },
    { label: 'Digital Showroom', path: '/showroom' },
    { label: 'Amenities', path: '/amenities' },
    { label: 'Location', path: '/location' }

  ] as const;

  readonly quickLinks = [

    { label: 'Apartment Pricing', path: '/pricing' },
    { label: 'Check Availability', path: '/inquiries' },
    { label: 'Book a Viewing', path: '/book-viewing' },
    { label: 'Contact Us', path: '/contact' }

  ] as const;

  readonly socialLinks = [

    {
      label: 'Instagram',
      url: PROPERTY_CONFIG.social.instagram,
      icon: Instagram
    },

    {
      label: 'Facebook',
      url: PROPERTY_CONFIG.social.facebook,
      icon: Facebook
    },

    {
      label: 'LinkedIn',
      url: PROPERTY_CONFIG.social.linkedin,
      icon: Linkedin
    },

    {
      label: 'YouTube',
      url: PROPERTY_CONFIG.social.youtube,
      icon: Youtube
    }

  ].filter(item => Boolean(item.url));

}
