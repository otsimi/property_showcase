import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  LucideAngularModule,
  MapPin,
  ArrowUpRight,
  Map
} from 'lucide-angular';

import {
  HOMEPAGE_CONTENT
} from '../../../../core/data/homepage.data';

import {
  PROPERTY_CONFIG
} from '../../../../core/config/property.config';

@Component({
  selector: 'app-location-preview',
  imports: [
    RouterLink,
    LucideAngularModule
  ],
  templateUrl: './location-preview.html',
  styleUrl: './location-preview.scss'
})
export class LocationPreview {

  readonly content = HOMEPAGE_CONTENT.location;

  readonly location = PROPERTY_CONFIG.location;

  readonly MapPin = MapPin;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Map = Map;

}
