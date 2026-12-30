import { describe, expect, it } from 'vitest';
import type { PricingOffer } from '../models/pricing.model';
import { resolveLeadContext } from './lead-context.utils';

const residences = [
  { id: 'one-bedroom', isPreview: true },
  { id: 'two-bedroom', isPreview: true }
];

const sale: PricingOffer = {
  id: 'two-bedroom-sale', residenceId: 'two-bedroom',
  residenceType: 'two-bedroom', transactionType: 'sale',
  title: 'Two-Bedroom Residence',
  price: { type: 'from', amount: 9500000, currency: 'KES', billingPeriod: 'one-time' },
  availability: { status: 'limited', availableUnits: 3 },
  featured: true, active: true, isPreview: true, sortOrder: 1
};
const reserved: PricingOffer = {
  ...sale, id: 'two-bedroom-rent', transactionType: 'rent',
  price: { type: 'fixed', amount: 85000, currency: 'KES', billingPeriod: 'monthly' },
  availability: { status: 'reserved', availableUnits: 0 }
};
const studio: PricingOffer = {
  ...sale, id: 'studio-sale', residenceId: undefined,
  residenceType: 'studio',
  price: { type: 'from', amount: 4500000, currency: 'KES', billingPeriod: 'one-time' }
};
const offers = [sale, reserved, studio];

describe('Lead context resolution', () => {
  it('preserves an offer selected from the pricing page', () => {
    const result = resolveLeadContext('contact', {
      enquiry: 'pricing', offer: sale.id, residence: 'two-bedroom', transaction: 'sale'
    }, offers, residences, true);
    expect(result.context).toEqual({
      source: 'contact', intent: 'pricing', residenceId: 'two-bedroom',
      residenceType: 'two-bedroom', offerId: sale.id, transactionType: 'sale',
      isPreview: true
    });
    expect(result.issues).toEqual([]);
  });

  it('resolves availability inquiries from residence links', () => {
    const result = resolveLeadContext('inquiries', {
      residence: 'one-bedroom'
    }, offers, residences, true);
    expect(result.context.intent).toBe('availability');
    expect(result.context.residenceId).toBe('one-bedroom');
  });

  it('resolves a viewing request without fabricating an offer', () => {
    const result = resolveLeadContext('book-viewing', {
      residence: 'two-bedroom'
    }, offers, residences, true);
    expect(result.context.intent).toBe('viewing');
    expect(result.context.offerId).toBeUndefined();
  });

  it('uses catalogue context rather than conflicting query values', () => {
    const result = resolveLeadContext('contact', {
      offer: sale.id, residence: 'one-bedroom', transaction: 'rent'
    }, offers, residences, true);
    expect(result.context.residenceId).toBe('two-bedroom');
    expect(result.context.transactionType).toBe('sale');
    expect(result.issues.map(issue => issue.code)).toEqual([
      'transaction-mismatch', 'residence-mismatch'
    ]);
  });

  it('does not attach a reserved offer to a new request', () => {
    const result = resolveLeadContext('contact', {
      offer: reserved.id
    }, offers, residences, true);
    expect(result.context.offerId).toBeUndefined();
    expect(result.context.residenceId).toBe('two-bedroom');
    expect(result.issues.map(issue => issue.code)).toEqual(['offer-unavailable']);
  });

  it('supports a standalone studio commercial offer without inventing a residence ID', () => {
    const result = resolveLeadContext('contact', {
      offer: studio.id
    }, offers, residences, true);
    expect(result.context.residenceType).toBe('studio');
    expect(result.context.offerId).toBe(studio.id);
    expect(result.context.residenceId).toBeUndefined();
  });

  it('drops unknown identifiers and unrecognized transaction values', () => {
    const result = resolveLeadContext('contact', {
      offer: 'missing', residence: 'not-a-residence', transaction: 'unknown'
    }, offers, residences, true);
    expect(result.context.offerId).toBeUndefined();
    expect(result.context.residenceId).toBeUndefined();
    expect(result.context.transactionType).toBeUndefined();
    expect(result.issues.map(issue => issue.code)).toEqual([
      'invalid-transaction', 'unknown-offer', 'unknown-residence'
    ]);
  });

  it('does not accept preview offers or design IDs outside preview mode', () => {
    const result = resolveLeadContext('contact', {
      offer: sale.id, residence: 'two-bedroom'
    }, offers, residences, false);
    expect(result.context.offerId).toBeUndefined();
    expect(result.context.residenceId).toBeUndefined();
    expect(result.context.isPreview).toBe(false);
  });

  it('allows an ordinary contact inquiry with no residence selected', () => {
    const result = resolveLeadContext('contact', {}, [], [], false);
    expect(result.context).toEqual({
      source: 'contact', intent: 'general', isPreview: false
    });
  });
});
