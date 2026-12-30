import { Component, computed, inject, ViewEncapsulation } from '@angular/core';
import { NavigationEnd, PRIMARY_OUTLET, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { ResidenceCatalogue } from '../../../core/services/residence-catalogue';
import { conversionLinks, marketingConversionContext } from '../../../core/utils/conversion-navigation.utils';

@Component({
  selector: 'app-mobile-conversion-bar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './mobile-conversion-bar.html',
  styleUrl: './mobile-conversion-bar.scss',
  // Route-specific scroll padding must reach the document root.
  // Every component selector is explicitly prefixed.
  encapsulation: ViewEncapsulation.None
})
export class MobileConversionBar {
  private readonly router = inject(Router);
  private readonly catalogue = inject(ResidenceCatalogue);

  private readonly url = toSignal(this.router.events.pipe(
    filter((event): event is NavigationEnd => event instanceof NavigationEnd),
    map(event => event.urlAfterRedirects)
  ), { initialValue: this.router.url });

  readonly context = computed(() => {
    const tree = this.router.parseUrl(this.url());
    const segments = tree.root.children[PRIMARY_OUTLET]?.segments.map(segment => segment.path) ?? [];
    return marketingConversionContext(segments, this.catalogue.residences());
  });

  readonly links = computed(() => conversionLinks(this.context()));
}
