import { describe, expect, it } from 'vitest';
import type { LeadDraft } from '../models/lead.model';
import { buildLeadPayload, effectiveLeadMode, isLeadEndpoint, isLeadReceipt, sameLeadFormValue } from './lead-submission.utils';

const draft: LeadDraft = {
  context: { source: 'inquiries', intent: 'pricing', isPreview: false, offerId: 'one-bedroom-sale',
    residenceId: 'one-bedroom', transactionType: 'sale' },
  contact: { fullName: ' Test Visitor ', email: ' visitor@example.com ', phone: '', preferredMethod: 'email' },
  message: ' Test message ', consentToContact: true
};

describe('lead submission helpers', () => {
  it('keeps preview properties in preview mode and preserves disabled mode', () => {
    expect(effectiveLeadMode('http', true)).toBe('preview');
    expect(effectiveLeadMode('http', false)).toBe('http');
    expect(effectiveLeadMode('disabled', true)).toBe('disabled');
  });

  it('compares actual scalar form values instead of event emissions', () => {
    expect(sameLeadFormValue({ email: '', consent: false }, { email: '', consent: false })).toBe(true);
    expect(sameLeadFormValue({ email: '', consent: false }, { email: 'a@b.com', consent: false })).toBe(false);
  });

  it('permits explicitly configured relative and HTTPS endpoints only', () => {
    expect(isLeadEndpoint('/api/leads')).toBe(true);
    expect(isLeadEndpoint('https://example.com/api/leads')).toBe(true);
    for (const invalid of ['', '//example.com/api', 'http://example.com/api', 'https:example.com',
      'https://user:password@example.com/api', '/api/leads?secret=x', '/\\example.com']) {
      expect(isLeadEndpoint(invalid)).toBe(false);
    }
  });

  it('creates a minimal normalized request without preview fields or invented prices', () => {
    expect(buildLeadPayload(draft, 'request-id')).toEqual({
      schemaVersion: 1, requestId: 'request-id', source: 'inquiries', intent: 'pricing',
      residenceId: 'one-bedroom', offerId: 'one-bedroom-sale', transactionType: 'sale',
      contact: { fullName: 'Test Visitor', email: 'visitor@example.com', phone: '', preferredMethod: 'email' },
      message: 'Test message', consentToContact: true
    });
  });

  it('does not serialize preview or unconsented drafts', () => {
    expect(() => buildLeadPayload({ ...draft, consentToContact: false }, 'id')).toThrow();
    expect(() => buildLeadPayload({ ...draft, context: { ...draft.context, isPreview: true } }, 'id')).toThrow();
  });

  it('does not attach an offer to a viewing request', () => {
    const payload = buildLeadPayload({
      ...draft, context: { ...draft.context, source: 'book-viewing', intent: 'viewing' },
      viewing: { preferredDate: '2027-01-02', preferredTime: 'morning' }
    }, 'id');
    expect(payload.offerId).toBeUndefined();
    expect(payload.viewing?.preferredDate).toBe('2027-01-02');
  });

  it('requires a recognized acceptance receipt', () => {
    expect(isLeadReceipt({ status: 'accepted', reference: 'LEAD-001' })).toBe(true);
    for (const invalid of [null, {}, { status: 'accepted', reference: '' },
      { status: 'confirmed', reference: '1' }, { status: 'accepted', reference: '<script>' }]) {
      expect(isLeadReceipt(invalid)).toBe(false);
    }
  });
});
