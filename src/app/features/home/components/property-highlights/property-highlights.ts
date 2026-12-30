import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  Building2,
  KeyRound,
  Images,
  CalendarDays
} from 'lucide-angular';

@Component({
  selector: 'app-property-highlights',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './property-highlights.html',
  styleUrl: './property-highlights.scss'
})
export class PropertyHighlights {

  readonly highlights = [

    {
      title: 'Explore Residences',
      description: 'Discover apartment designs',
      icon: Building2,
      path: '/residences'
    },

    {
      title: 'Buy or Rent',
      description: 'Explore property opportunities',
      icon: KeyRound,
      path: '/pricing'
    },

    {
      title: 'Digital Showroom',
      description: 'Discover the interiors',
      icon: Images,
      path: '/showroom'
    },

    {
      title: 'Private Viewings',
      description: 'Plan your property visit',
      icon: CalendarDays,
      path: '/book-viewing'
    }

  ] as const;

}
