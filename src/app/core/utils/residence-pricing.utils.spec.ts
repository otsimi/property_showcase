import { describe, expect, it } from 'vitest';

import { PREVIEW_PRICING_OFFERS } from '../constants/pricing.constants';
import { PricingOffer } from '../models/pricing.model';
import { summarizeResidencePricing } from './residence-pricing.utils';

const offersFor = (id: string) =>
  PREVIEW_PRICING_OFFERS.filter(offer => offer.residenceId === id);

describe('Residence pricing integration', () => {
  it('links both transactions to each existing residence', () => {
    for (const id of ['one-bedroom', 'two-bedroom', 'three-bedroom']) {
      expect(offersFor(id).map(offer => offer.transactionType).sort())
        .toEqual(['rent', 'sale']);
    }
  });

  it('keeps studio pricing without a nonexistent detail route', () => {
    const studios = PREVIEW_PRICING_OFFERS.filter(
      offer => offer.residenceType === 'studio'
    );
    expect(studios).toHaveLength(2);
    expect(studios.every(offer => offer.residenceId === undefined)).toBe(true);
  });

  it('displays the actual one-bedroom sale price', () => {
    const result = summarizeResidencePricing(offersFor('one-bedroom'), 'sale');
    expect(result.offer?.id).toBe('one-bedroom-sale');
    expect(result.priceLabel).toBe('From KSh 6,500,000');
    expect(result.enquiryAllowed).toBe(true);
  });

  it('displays the actual one-bedroom monthly rental', () => {
    const result = summarizeResidencePricing(offersFor('one-bedroom'), 'rent');
    expect(result.priceLabel).toBe('KSh 55,000 / month');
    expect(result.availabilityLabel).toBe('Available');
  });

  it('preserves reserved rental price without enabling enquiry', () => {
    const result = summarizeResidencePricing(offersFor('two-bedroom'), 'rent');
    expect(result.priceLabel).toBe('KSh 85,000 / month');
    expect(result.availabilityLabel).toBe('Reserved');
    expect(result.enquiryAllowed).toBe(false);
  });

  it('shows on-request pricing without inventing a rental amount', () => {
    const result = summarizeResidencePricing(offersFor('three-bedroom'), 'rent');
    expect(result.priceLabel).toBe('Price on request');
    expect(result.enquiryAllowed).toBe(true);
  });

  it('handles missing offers', () => {
    const result = summarizeResidencePricing([], 'sale');
    expect(result.offer).toBeNull();
    expect(result.priceLabel).toBe('To be confirmed');
    expect(result.enquiryAllowed).toBe(false);
  });

  it('ignores inactive offers', () => {
    const offers = offersFor('one-bedroom').map(offer => ({
      ...offer, active: false
    }));
    expect(summarizeResidencePricing(offers, 'sale').offer).toBeNull();
  });

  it('prefers available inventory over a closed recommended offer', () => {
    const original = offersFor('two-bedroom').find(
      offer => offer.transactionType === 'rent'
    )!;
    const available: PricingOffer = {
      ...original,
      id: 'another-rental-offer',
      sortOrder: original.sortOrder + 1,
      availability: { status: 'available', availableUnits: 1 }
    };
    const result = summarizeResidencePricing([original, available], 'rent');
    expect(result.offer?.id).toBe(available.id);
    expect(result.offerCount).toBe(2);
    expect(result.enquiryAllowed).toBe(true);
  });
});
