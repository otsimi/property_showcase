import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  ArrowUpRight,
  Building2
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

@Component({
  selector: 'app-property-overview',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './property-overview.html',
  styleUrl: './property-overview.scss'
})
export class PropertyOverview {

  readonly content = HOMEPAGE_CONTENT.overview;

  readonly ArrowUpRight = ArrowUpRight;
  readonly Building2 = Building2;

  readonly imageAvailable = signal(true);

  onImageError(): void {
    this.imageAvailable.set(false);
  }

}
