import { describe, expect, it } from 'vitest';
import type { LeadDraft } from '../models/lead.model';
import { isCalendarDate, validateLeadDraft } from './lead-validation.utils';

const validDraft: LeadDraft = {
  context: { source: 'contact', intent: 'general', isPreview: true },
  contact: {
    fullName: 'Test Client',
    email: 'client@example.com',
    phone: '',
    preferredMethod: 'email'
  },
  message: 'I would like to learn more.',
  consentToContact: true
};
const fields = (draft: LeadDraft, minimumDate?: string) =>
  validateLeadDraft(draft, minimumDate).issues.map(issue => issue.field);

describe('Lead draft validation', () => {
  it('accepts a general inquiry with a valid email', () => {
    expect(validateLeadDraft(validDraft).valid).toBe(true);
  });

  it('accepts phone contact without requiring an email', () => {
    const draft: LeadDraft = {
      ...validDraft,
      contact: { ...validDraft.contact, preferredMethod: 'phone', phone: '+254 712 345 678', email: '' }
    };
    expect(validateLeadDraft(draft).valid).toBe(true);
  });

  it('requires the contact method selected by the visitor', () => {
    expect(fields({ ...validDraft, contact: { ...validDraft.contact, email: '' } }))
      .toContain('email');
  });

  it('rejects invalid optional contact details when supplied', () => {
    expect(fields({ ...validDraft, contact: { ...validDraft.contact, phone: 'not a phone' } }))
      .toContain('phone');
  });

  it('requires a name, general inquiry message and contact consent', () => {
    expect(fields({
      ...validDraft,
      contact: { ...validDraft.contact, fullName: ' ' },
      message: '',
      consentToContact: false
    })).toEqual(['fullName', 'message', 'consentToContact']);
  });

  it('rejects a message above the configured length', () => {
    expect(fields({ ...validDraft, message: 'a'.repeat(1001) })).toContain('message');
  });

  it('accepts a pricing inquiry without a separate message', () => {
    const draft: LeadDraft = {
      ...validDraft,
      context: { source: 'contact', intent: 'pricing', isPreview: true },
      message: ''
    };
    expect(validateLeadDraft(draft).valid).toBe(true);
  });

  it('validates real calendar dates', () => {
    expect(isCalendarDate('2028-02-29')).toBe(true);
    expect(isCalendarDate('2027-02-29')).toBe(false);
    expect(isCalendarDate('2027-02-30')).toBe(false);
  });

  it('requires a date and time preference for viewing requests', () => {
    const draft: LeadDraft = {
      ...validDraft,
      context: { source: 'book-viewing', intent: 'viewing', isPreview: true },
      message: ''
    };
    expect(fields(draft)).toEqual(['preferredDate', 'preferredTime']);
  });

  it('applies an explicitly supplied earliest viewing date', () => {
    const draft: LeadDraft = {
      ...validDraft,
      context: { source: 'book-viewing', intent: 'viewing', isPreview: true },
      viewing: { preferredDate: '2027-01-05', preferredTime: 'flexible' }
    };
    expect(validateLeadDraft(draft, '2027-01-04').valid).toBe(true);
    expect(fields(draft, '2027-01-06')).toEqual(['preferredDate']);
  });
});
