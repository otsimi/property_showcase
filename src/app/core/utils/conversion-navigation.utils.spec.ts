import { describe, expect, it } from 'vitest';
import { catalogueInquiryParams, conversionLinks, marketingConversionContext } from './conversion-navigation.utils';
import type { LeadContext } from '../models/lead.model';

const residences = [{ id: 'one-bedroom-a', name: 'One Bedroom A' }];
const context: LeadContext = {
  source: 'inquiries', intent: 'pricing', isPreview: true,
  residenceId: residences[0]!.id, residenceType: 'one-bedroom',
  transactionType: 'rent', offerId: 'offer-a'
};

describe('conversion navigation', () => {
  it('uses exact validated details and does not carry the selected offer into a new journey', () => {
    const links = conversionLinks(context);
    expect(links.inquiryParams).toEqual({
      enquiry: 'availability', residence: 'one-bedroom-a', transaction: 'rent'
    });
    expect(links.viewingParams).toEqual({ residence: 'one-bedroom-a', transaction: 'rent' });
    expect(links.browsePath).toEqual(['/residences', 'one-bedroom-a']);
  });
  it('supports category-only and general preferences without inventing detail routes', () => {
    expect(conversionLinks({ residenceType: 'studio' }).viewingParams).toEqual({ residence: 'studio' });
    expect(conversionLinks({ residenceType: 'studio' }).browsePath).toEqual(['/residences']);
    expect(conversionLinks().inquiryParams).toEqual({ enquiry: 'availability' });
  });
  it('does not forward private fields even when a larger object is passed', () => {
    const visitorContext = { ...context, fullName: 'Test Visitor', email: 'visitor@example.com', message: 'Private' };
    expect(JSON.stringify(conversionLinks(visitorContext))).not.toContain('visitor@example.com');
    expect(conversionLinks(visitorContext).viewingParams['offer']).toBeUndefined();
  });
  it('shows actions on the exact marketing routes', () => {
    for (const segments of [[], ['about'], ['residences'], ['residences', 'compare'],
      ['showroom'], ['amenities'], ['location'], ['pricing'], ['floor-plans']]) {
      expect(marketingConversionContext(segments, residences)).toEqual({});
    }
  });
  it('does not show fixed actions on forms, previews or missing routes', () => {
    for (const segments of [['contact'], ['inquiries'], ['book-viewing'], ['pricing-preview'],
      ['location-preview'], ['unknown'], ['residences', 'missing'], ['residences', 'compare', 'extra']]) {
      expect(marketingConversionContext(segments, residences)).toBeNull();
    }
  });
  it('preselects a known exact design from the detail route', () => {
    expect(marketingConversionContext(['residences', 'one-bedroom-a'], residences)).toEqual({
      residenceId: 'one-bedroom-a', residenceLabel: 'One Bedroom A'
    });
  });
  it('maps catalogue filters to a general enquiry by type and transaction', () => {
    expect(catalogueInquiryParams({ bedrooms: 2, purpose: 'buy' })).toEqual({
      enquiry: 'availability', residence: 'two-bedroom', transaction: 'sale'
    });
    expect(catalogueInquiryParams({ bedrooms: null, purpose: 'rent' })).toEqual({
      enquiry: 'availability', transaction: 'rent'
    });
    expect(catalogueInquiryParams({ bedrooms: 4, purpose: 'all' })).toEqual({ enquiry: 'availability' });
  });
});
