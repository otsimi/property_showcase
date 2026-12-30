import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './layout/header/header';
import { Footer } from './layout/footer/footer';
import {
  MobileNavigation
} from './layout/mobile-navigation/mobile-navigation';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Footer,
    MobileNavigation
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {}
