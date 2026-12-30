import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  ArrowUpRight,
  Building2,
  ChevronRight,
  DraftingCompass,
  Images,
  LucideAngularModule,
  MapPin
} from 'lucide-angular';

import { PROPERTY_CONFIG } from '../../core/config/property.config';
import { DEMO_IMAGES } from '../../core/constants/demo-images.constants';
import { ABOUT_CONTENT } from '../../core/constants/about-content.constants';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  readonly property = PROPERTY_CONFIG;
  readonly content = ABOUT_CONTENT;
  readonly previewMode = this.property.development.previewMode;

  readonly ArrowUpRight = ArrowUpRight;
  readonly Building2 = Building2;
  readonly ChevronRight = ChevronRight;

  readonly icons = {
    architecture: DraftingCompass,
    lifestyle: Images,
    location: MapPin
  } as const;

  readonly heroImage = this.previewMode
    ? DEMO_IMAGES.property.hero
    : this.content.confirmedImages.hero;

  readonly interiorImage = this.previewMode
    ? DEMO_IMAGES.property.lifestyle
    : this.content.confirmedImages.interior;

  readonly heroFailed = signal(false);
  readonly interiorFailed = signal(false);

  readonly locationLabel = [
    this.property.location.neighbourhood,
    this.property.location.city
  ].filter(Boolean).join(', ');

  onHeroError(): void {
    this.heroFailed.set(true);
  }

  onInteriorError(): void {
    this.interiorFailed.set(true);
  }
}
