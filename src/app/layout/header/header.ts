import {
  Component,
  DestroyRef,
  inject,
  signal,
  HostListener
} from '@angular/core';

import {
  Router,
  RouterLink,
  RouterLinkActive,
  NavigationEnd
} from '@angular/router';

import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import {
  LucideAngularModule,
  Building2,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  Mail
} from 'lucide-angular';

import {
  PROPERTY_CONFIG
} from '../../core/config/property.config';

import {
  MAIN_NAVIGATION
} from '../../core/constants/navigation.constants';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideAngularModule
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {

  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly property = PROPERTY_CONFIG;
  readonly navigation = MAIN_NAVIGATION;

  readonly Building2 = Building2;
  readonly Menu = Menu;
  readonly X = X;
  readonly ArrowUpRight = ArrowUpRight;
  readonly Phone = Phone;
  readonly Mail = Mail;

  readonly menuOpen = signal(false);

  constructor() {

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(() => {
      this.closeMenu();
    });

  }

  toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

}
