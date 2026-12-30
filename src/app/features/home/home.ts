import { Component } from '@angular/core';

import { Hero } from './components/hero/hero';

import { PropertyHighlights } from './components/property-highlights/property-highlights';

import { PropertyOverview } from './components/property-overview/property-overview';

import { FeaturedResidences } from './components/featured-residences/featured-residences';

import { FeaturedAmenities } from './components/featured-amenities/featured-amenities';

import { ShowroomPreview } from './components/showroom-preview/showroom-preview';

import { LocationPreview } from './components/location-preview/location-preview';

import { LifestyleExperience } from '../../shared/components/lifestyle-experience/lifestyle-experience';

import { HomePricing } from './components/home-pricing/home-pricing';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    PropertyHighlights,
    PropertyOverview,
    FeaturedResidences,
    FeaturedAmenities,
    ShowroomPreview,
    LocationPreview,
    LifestyleExperience,
    HomePricing
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}