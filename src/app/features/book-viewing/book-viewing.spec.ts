import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { BookViewing } from './book-viewing';
import type { PricingOffer } from '../../core/models/pricing.model';
import type { ResidenceCardData } from '../../core/models/residence-card.model';
import { PricingCatalogue } from '../../core/services/pricing-catalogue';
import { ResidenceCatalogue } from '../../core/services/residence-catalogue';
import { localCalendarDate } from '../../core/utils/viewing-request.utils';

const design: ResidenceCardData = {
  id: 'one-bedroom', name: 'One-Bedroom Residence', description: '', image: '',
  bedrooms: 1, availability: 'on-request', isPreview: true
};
const sale: PricingOffer = {
  id: 'one-bedroom-sale', residenceId: design.id, residenceType: 'one-bedroom',
  title: design.name, transactionType: 'sale',
  price: { type: 'from', amount: 6500000, currency: 'KES', billingPeriod: 'one-time' },
  availability: { status: 'available', availableUnits: 1 },
  active: true, featured: true, sortOrder: 1, isPreview: true
};
const studio: PricingOffer = {
  ...sale, id: 'studio-sale', residenceId: undefined, residenceType: 'studio',
  title: 'Studio Residence'
};

function laterDay(offset: number): string {
  const day = new Date();
  day.setDate(day.getDate() + offset);
  return localCalendarDate(day);
}

describe('BookViewing', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    const offers = signal<readonly PricingOffer[]>([sale, studio]);
    const designs = signal<readonly ResidenceCardData[]>([design]);

    await TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'book-viewing', component: BookViewing }]),
        {
          provide: PricingCatalogue,
          useValue: { previewMode: true, offers }
        },
        {
          provide: ResidenceCatalogue,
          useValue: {
            residences: designs,
            getResidenceById: (id: string) => designs().find(item => item.id === id)
          }
        }
      ]
    }).compileComponents();
    harness = await RouterTestingHarness.create();
  });

  it('opens a general viewing request without a fabricated appointment', async () => {
    const page = await harness.navigateByUrl('/book-viewing', BookViewing);
    expect(page.context().intent).toBe('viewing');
    expect(page.form.controls.residence.value).toBe('');
    expect(page.form.controls.preferredDate.value).toBe('');
    expect(page.reviewed()).toBe(false);
  });

  it('preselects the actual residence and transaction from query parameters', async () => {
    const page = await harness.navigateByUrl(
      '/book-viewing?residence=one-bedroom&transaction=rent', BookViewing);
    expect(page.form.controls.residence.value).toBe(design.id);
    expect(page.residenceLabel()).toBe(design.name);
    expect(page.context().transactionType).toBe('rent');
  });

  it('uses offer context as a visit preference, not a reservation of that offer', async () => {
    const page = await harness.navigateByUrl('/book-viewing?offer=studio-sale', BookViewing);
    expect(page.form.controls.residence.value).toBe('studio');
    expect(page.context().residenceType).toBe('studio');
    expect(page.context().residenceId).toBeUndefined();
    expect(page.context().offerId).toBeUndefined();
    expect(page.context().transactionType).toBe('sale');
  });

  it('ignores an unknown residence ID and exposes the context warning', async () => {
    const page = await harness.navigateByUrl('/book-viewing?residence=missing-design', BookViewing);
    expect(page.form.controls.residence.value).toBe('');
    expect(page.resolution().issues.some(issue => issue.code === 'unknown-residence')).toBe(true);
  });

  it('updates the view summary when form preferences change', async () => {
    const page = await harness.navigateByUrl('/book-viewing', BookViewing);
    page.form.patchValue({
      residence: design.id, transaction: 'sale',
      preferredDate: laterDay(1), preferredTime: 'afternoon'
    });
    expect(page.residenceLabel()).toBe(design.name);
    expect(page.transactionLabel()).toBe('Buying');
    expect(page.dateLabel()).not.toBe('');
    expect(page.timeLabel()).toBe('Afternoon');
  });

  it('requires a valid date, contact details and consent', async () => {
    const page = await harness.navigateByUrl('/book-viewing', BookViewing);
    page.onReview();
    expect(page.fieldError('preferredDate')).not.toBeNull();
    expect(page.fieldError('fullName')).not.toBeNull();
    expect(page.fieldError('email')).not.toBeNull();
    expect(page.fieldError('consentToContact')).not.toBeNull();
    expect(page.reviewed()).toBe(false);
  });

  it('rejects dates in the past even if a form value is set directly', async () => {
    const page = await harness.navigateByUrl('/book-viewing', BookViewing);
    page.form.patchValue({
      fullName: 'Test Visitor', email: 'visitor@example.com',
      preferredDate: laterDay(-1), consentToContact: true
    });
    page.onReview();
    expect(page.fieldError('preferredDate')).not.toBeNull();
    expect(page.reviewed()).toBe(false);
  });

  it('allows a valid phone-based request and never confirms an appointment', async () => {
    const page = await harness.navigateByUrl('/book-viewing?residence=one-bedroom', BookViewing);
    page.form.patchValue({
      fullName: 'Test Visitor', phone: '+254700000000', preferredMethod: 'phone',
      preferredDate: laterDay(1), preferredTime: 'morning', consentToContact: true
    });
    page.onReview();

expect(page.issues()).toEqual([]);
expect(page.reviewed()).toBe(true);

harness.detectChanges();

expect(page.reviewed()).toBe(true);
    expect(harness.routeNativeElement?.textContent).toContain('no appointment has been confirmed');
    page.form.controls.preferredTime.setValue('afternoon');
    expect(page.reviewed()).toBe(false);
  });

  it('keeps personal fields when route preferences change, and clears them on reset', async () => {
    const page = await harness.navigateByUrl('/book-viewing?residence=one-bedroom', BookViewing);
    page.form.patchValue({ fullName: 'Test Visitor', preferredDate: laterDay(1), consentToContact: true });
    const next = await harness.navigateByUrl('/book-viewing?residence=studio', BookViewing);
    expect(next.form.controls.fullName.value).toBe('Test Visitor');
    expect(next.form.controls.residence.value).toBe('studio');
    next.resetDetails();
    expect(next.form.controls.fullName.value).toBe('');
    expect(next.form.controls.preferredDate.value).toBe('');
    expect(next.form.controls.consentToContact.value).toBe(false);
    expect(next.form.controls.residence.value).toBe('studio');
  });

  it('completes the reviewed demo request without sending data and clears state on edit', async () => {
    const page = await harness.navigateByUrl('/book-viewing?residence=one-bedroom', BookViewing);
    page.form.patchValue({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      preferredDate: laterDay(1),
      consentToContact: true
    });
    page.onReview();
    harness.detectChanges();
    expect(page.issues()).toEqual([]);
    expect(page.reviewed()).toBe(true);
    page.onSubmit();
    harness.detectChanges();
    expect(page.submission.state().status).toBe('preview');
    expect(harness.routeNativeElement?.textContent).toContain('Demonstration complete.');
    page.form.controls.fullName.setValue('Changed Visitor');
    expect(page.submission.state().status).toBe('idle');
    expect(page.reviewed()).toBe(false);
  });
});
