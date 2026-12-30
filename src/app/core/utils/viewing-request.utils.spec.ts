import { describe, expect, it } from 'vitest';
import type { LeadContext } from '../models/lead.model';
import type { PricingOffer } from '../models/pricing.model';
import type { ResidenceCardData } from '../models/residence-card.model';
import {
  localCalendarDate, viewingDateLabel, viewingResidenceOptions, viewingRoutePreferences
} from './viewing-request.utils';

const labels = {
  studio: 'Studio', 'one-bedroom': 'One Bedroom',
  'two-bedroom': 'Two Bedroom', 'three-bedroom': 'Three Bedroom'
};
const design: ResidenceCardData = {
  id: 'one-bedroom-a', name: 'One Bedroom A', description: '', image: '',
  bedrooms: 1, availability: 'on-request', isPreview: true
};
const offer: PricingOffer = {
  id: 'one-bedroom-sale', residenceId: design.id, residenceType: 'one-bedroom',
  title: 'One Bedroom', transactionType: 'sale',
  price: { type: 'from', amount: 6500000, currency: 'KES', billingPeriod: 'one-time' },
  availability: { status: 'available', availableUnits: 1 },
  active: true, isPreview: true, featured: true, sortOrder: 1
};
const studio: PricingOffer = {
  ...offer, id: 'studio-sale', residenceId: undefined, residenceType: 'studio'
};
const context: LeadContext = {
  source: 'book-viewing', intent: 'viewing', residenceId: design.id,
  residenceType: 'one-bedroom', transactionType: 'sale', isPreview: true
};

describe('viewing request helpers', () => {
  it('keeps a local calendar day at midnight and late evening', () => {
    expect(localCalendarDate(new Date(2026, 11, 31, 0, 1))).toBe('2026-12-31');
    expect(localCalendarDate(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
    expect(localCalendarDate(new Date(NaN))).toBe('');
  });

  it('formats valid calendar days and rejects impossible dates', () => {
    expect(viewingDateLabel('2028-02-29')).toContain('2028');
    expect(viewingDateLabel('2026-02-29')).toBe('');
    expect(viewingDateLabel('')).toBe('');
  });

  it('lists actual designs once and standalone studio categories', () => {
    expect(viewingResidenceOptions([design], [offer, studio, studio], labels, true))
      .toEqual([{ value: design.id, label: design.name }, { value: 'studio', label: 'Studio' }]);
  });

  it('excludes inactive and preview-only catalogue entries in confirmed mode', () => {
    expect(viewingResidenceOptions([design], [offer, { ...studio, active: false, isPreview: false }],
      labels, false)).toEqual([]);
  });

  it('preserves a recognised residence preference and transaction', () => {
    const options = viewingResidenceOptions([design], [offer], labels, true);
    expect(viewingRoutePreferences(context, options)).toEqual({ residence: design.id, transaction: 'sale' });
    expect(viewingRoutePreferences(context, [])).toEqual({ residence: '', transaction: 'sale' });
  });
});
