import { Injectable, inject } from '@angular/core';
import type { ParamMap } from '@angular/router';

import type { LeadContextResolution, LeadSource } from '../models/lead.model';
import { PricingCatalogue } from './pricing-catalogue';
import { ResidenceCatalogue } from './residence-catalogue';
import { resolveLeadContext } from '../utils/lead-context.utils';

/** Stateless, SSR-safe adapter for Angular route context. */
@Injectable({ providedIn: 'root' })
export class LeadContextService {
  private readonly pricingCatalogue = inject(PricingCatalogue);
  private readonly residenceCatalogue = inject(ResidenceCatalogue);

  resolve(source: LeadSource, params: ParamMap): LeadContextResolution {
    return resolveLeadContext(
      source,
      {
        enquiry: params.get('enquiry'),
        residence: params.get('residence'),
        offer: params.get('offer'),
        transaction: params.get('transaction')
      },
      this.pricingCatalogue.offers(),
      this.residenceCatalogue.residences(),
      this.pricingCatalogue.previewMode
    );
  }
}
