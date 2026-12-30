import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowUpRight } from 'lucide-angular';

import { PricingOffer } from '../../../../core/models/pricing.model';
import { PricingCatalogue } from '../../../../core/services/pricing-catalogue';
import { ResidenceCatalogue } from '../../../../core/services/residence-catalogue';
import { canEnquire, formatCurrency } from '../../../../core/utils/pricing.utils';
import { selectHomepageOffers } from '../../../../core/utils/home-pricing.utils';
import { PricingCard } from '../../../../shared/components/pricing-card/pricing-card';

@Component({
  selector: 'app-home-pricing',
  standalone: true,
  imports: [RouterLink, LucideAngularModule, PricingCard],
  templateUrl: './home-pricing.html',
  styleUrl: './home-pricing.scss'
})
export class HomePricing {
  private readonly catalogue = inject(PricingCatalogue);
  private readonly residences = inject(ResidenceCatalogue);
  private readonly router = inject(Router);

  readonly ArrowUpRight = ArrowUpRight;

  readonly saleStartingPrice = computed(() =>
    this.catalogue.getStartingPrice('sale')
  );

  readonly rentStartingPrice = computed(() =>
    this.catalogue.getStartingPrice('rent')
  );

  readonly salePriceLabel = computed(() => {
    const price = this.saleStartingPrice();
    return price === null ? 'To be confirmed' : formatCurrency(price);
  });

  readonly rentPriceLabel = computed(() => {
    const price = this.rentStartingPrice();
    return price === null ? 'To be confirmed' : formatCurrency(price);
  });

  readonly saleOffers = computed(() =>
    selectHomepageOffers(this.catalogue.offers(), 'sale')
  );

  readonly rentalOffers = computed(() =>
    selectHomepageOffers(this.catalogue.offers(), 'rent')
  );

  readonly previewMode = computed(() =>
    this.catalogue.previewMode ||
    this.catalogue.offers().some(offer => offer.isPreview)
  );

  readonly hasFeaturedOffers = computed(() =>
    this.saleOffers().length > 0 || this.rentalOffers().length > 0
  );

  hasResidence(offer: PricingOffer): boolean {
    return !!offer.residenceId &&
      !!this.residences.getResidenceById(offer.residenceId);
  }

  residenceImage(offer: PricingOffer): string | null {
    if (!offer.residenceId) {
      return null;
    }

    return this.residences.getResidenceById(offer.residenceId)?.image ?? null;
  }

  onViewResidence(offer: PricingOffer): void {
    const id = offer.residenceId;

    if (id && this.residences.getResidenceById(id)) {
      void this.router.navigate(['/residences', id]);
    }
  }

  onEnquire(offer: PricingOffer): void {
    const currentOffer = this.catalogue.getOfferById(offer.id);

    if (!currentOffer || !canEnquire(currentOffer)) {
      return;
    }

    void this.router.navigate(['/inquiries'], {
      queryParams: {
        enquiry: 'pricing',
        offer: currentOffer.id,
        transaction: currentOffer.transactionType,
        residence: currentOffer.residenceId ?? currentOffer.residenceType
      }
    });
  }
}
