import { Component } from '@angular/core';

import { Hero } from './components/hero/hero';

import {
  PropertyHighlights
} from './components/property-highlights/property-highlights';

import {
  PropertyOverview
} from './components/property-overview/property-overview';

@Component({
  selector: 'app-home',
  imports: [
    Hero,
    PropertyHighlights,
    PropertyOverview
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}
