import { describe, expect, it } from 'vitest';
import { convertToParamMap } from '@angular/router';
import type { LeadContext } from '../models/lead.model';
import type { PricingOffer } from '../models/pricing.model';
import {
  legacyContactInquiryParams, matchingInquiryOffers, offerInquiryParams
} from './inquiry-navigation.utils';

const sale: PricingOffer = {
  id: 'one-bedroom-sale', residenceId: 'one-bedroom-a',
  residenceType: 'one-bedroom', title: 'One-Bedroom Residence',
  transactionType: 'sale',
  price: { type: 'from', amount: 6500000, currency: 'KES', billingPeriod: 'one-time' },
  availability: { status: 'available', availableUnits: 1 },
  active: true, featured: true, sortOrder: 1, isPreview: true
};
const rent: PricingOffer = {
  ...sale, id: 'one-bedroom-rent', transactionType: 'rent',
  price: { type: 'fixed', amount: 55000, currency: 'KES', billingPeriod: 'monthly' },
  availability: { status: 'reserved', availableUnits: 0 }
};
const another = { ...sale, id: 'different-design', residenceId: 'one-bedroom-b' };
const context: LeadContext = {
  source: 'inquiries', intent: 'availability', residenceId: 'one-bedroom-a',
  residenceType: 'one-bedroom', isPreview: true
};

describe('inquiry navigation', () => {
  it('uses the exact residence ID instead of the generic type', () => {
    expect(offerInquiryParams(sale)).toEqual({
      enquiry: 'pricing', offer: sale.id, transaction: 'sale', residence: 'one-bedroom-a'
    });
  });

  it('supports studio offers without inventing a design ID', () => {
    expect(offerInquiryParams({ ...sale, residenceId: undefined, residenceType: 'studio' }).residence)
      .toBe('studio');
  });

  it('matches exact designs and filters by requested transaction', () => {
    expect(matchingInquiryOffers(context, [sale, rent, another], true)).toEqual([sale, rent]);
    expect(matchingInquiryOffers({ ...context, transactionType: 'rent' }, [sale, rent, another], true))
      .toEqual([rent]);
  });

  it('does not show preview or inactive offers in confirmed mode', () => {
    expect(matchingInquiryOffers(context, [sale, { ...rent, active: false, isPreview: false }], false))
      .toEqual([]);
  });

  it('matches category-only preferences including studio', () => {
    const studio = { ...sale, residenceId: undefined, residenceType: 'studio' as const };
    expect(matchingInquiryOffers({ ...context, residenceId: undefined, residenceType: 'studio' },
      [sale, studio], true)).toEqual([studio]);
  });

  it('keeps ordinary contact links separate', () => {
    expect(legacyContactInquiryParams(convertToParamMap({}))).toBeNull();
    expect(legacyContactInquiryParams(convertToParamMap({ enquiry: 'general' }))).toBeNull();
  });

  it('forwards only commercial parameters from legacy contact links', () => {
    expect(legacyContactInquiryParams(convertToParamMap({
      offer: sale.id, residence: sale.residenceId, transaction: 'sale', email: 'private@example.com'
    }))).toEqual({
      enquiry: 'pricing', offer: sale.id, residence: sale.residenceId, transaction: 'sale'
    });
  });
});
