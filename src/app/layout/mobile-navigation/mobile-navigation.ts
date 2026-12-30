import { Component } from '@angular/core';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import {
  LucideAngularModule,
  House,
  Building2,
  Images,
  CalendarDays,
  MessageCircle
} from 'lucide-angular';

@Component({
  selector: 'app-mobile-navigation',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideAngularModule
  ],
  templateUrl: './mobile-navigation.html',
  styleUrl: './mobile-navigation.scss'
})
export class MobileNavigation {

  readonly items = [

    {
      label: 'Home',
      path: '/',
      icon: House,
      exact: true
    },

    {
      label: 'Units',
      path: '/residences',
      icon: Building2,
      exact: false
    },

    {
      label: 'Gallery',
      path: '/showroom',
      icon: Images,
      exact: false
    },

    {
      label: 'Viewing',
      path: '/book-viewing',
      icon: CalendarDays,
      exact: false
    },

    {
      label: 'Inquire',
      path: '/inquiries',
      icon: MessageCircle,
      exact: false
    }

  ] as const;

}
