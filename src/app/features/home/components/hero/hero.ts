import {
  Component,
  signal
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  ArrowDown,
  CalendarDays
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

@Component({
  selector: 'app-hero',

  imports: [
    RouterLink,
    LucideAngularModule
  ],

  templateUrl: './hero.html',

  styleUrl: './hero.scss'
})
export class Hero {

  readonly content = HOMEPAGE_CONTENT.hero;

  readonly previewMode =
    PROPERTY_CONFIG.development.previewMode;

  // =============================================
  // ICONS
  // =============================================

  readonly ArrowUpRight = ArrowUpRight;

  readonly ArrowDown = ArrowDown;

  readonly CalendarDays = CalendarDays;

  // =============================================
  // IMAGE STATE
  // =============================================

  readonly imageAvailable = signal(true);

  onImageError(): void {

    this.imageAvailable.set(false);

  }

}