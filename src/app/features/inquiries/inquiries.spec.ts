import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { Inquiries } from './inquiries';
import type { PricingOffer } from '../../core/models/pricing.model';
import type { ResidenceCardData } from '../../core/models/residence-card.model';
import { PricingCatalogue } from '../../core/services/pricing-catalogue';
import { ResidenceCatalogue } from '../../core/services/residence-catalogue';

const residence: ResidenceCardData = {
  id: 'one-bedroom', name: 'One-Bedroom Residence',
  description: '', image: '', bedrooms: 1,
  availability: 'on-request', isPreview: true
};

const sale: PricingOffer = {
  id: 'one-bedroom-sale', residenceId: residence.id,
  residenceType: 'one-bedroom', title: residence.name,
  transactionType: 'sale',
  price: { type: 'from', amount: 6500000, currency: 'KES', billingPeriod: 'one-time' },
  availability: { status: 'available', availableUnits: 6 },
  active: true, featured: true, sortOrder: 1, isPreview: true
};
const reserved: PricingOffer = {
  ...sale, id: 'one-bedroom-rent', transactionType: 'rent',
  price: { type: 'fixed', amount: 55000, currency: 'KES', billingPeriod: 'monthly' },
  availability: { status: 'reserved', availableUnits: 0 }
};

describe('Inquiries', () => {
  let harness: RouterTestingHarness;

  beforeEach(async () => {
    const offers = signal<readonly PricingOffer[]>([sale, reserved]);
    const designs = signal<readonly ResidenceCardData[]>([residence]);

    await TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'inquiries', component: Inquiries }]),
        {
          provide: PricingCatalogue,
          useValue: {
            previewMode: true,
            offers,
            getOfferById: (id: string) => offers().find(offer => offer.id === id)
          }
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

  it('opens a general availability inquiry with undecided preferences', async () => {
    const page = await harness.navigateByUrl('/inquiries', Inquiries);
    expect(page.context().intent).toBe('availability');
    expect(page.form.controls.residence.value).toBe('');
    expect(page.selectedOffer()).toBeNull();
  });

  it('preserves a valid pricing offer selected on another page', async () => {
    const page = await harness.navigateByUrl(
      '/inquiries?enquiry=pricing&offer=one-bedroom-sale&transaction=sale&residence=one-bedroom',
      Inquiries
    );
    expect(page.context().offerId).toBe(sale.id);
    expect(page.context().intent).toBe('pricing');
    expect(page.selectedPrice()).toBe('From KSh 6,500,000');
    expect(page.selectedAvailability()).toBe('Available');
    expect(page.form.controls.residence.value).toBe(residence.id);
  });

  it('treats a closed offer as a general preference rather than a selected offer', async () => {
    const page = await harness.navigateByUrl(
      '/inquiries?enquiry=pricing&offer=one-bedroom-rent',
      Inquiries
    );
    expect(page.selectedOffer()).toBeNull();
    expect(page.resolution().issues.some(issue => issue.code === 'offer-unavailable'))
      .toBe(true);
    expect(page.form.controls.transaction.value).toBe('rent');
  });

  it('shows the selected design and matching sale and rental offers', async () => {
    const page = await harness.navigateByUrl('/inquiries?residence=one-bedroom', Inquiries);
    expect(page.preferenceLabel()).toBe(residence.name);
    expect(page.matchingOffers().map(row => row.offer.id)).toEqual([sale.id, reserved.id]);
    expect(page.matchingOffers()[1]?.canEnquire).toBe(false);
    page.form.controls.transaction.setValue('sale');
    expect(page.matchingOffers().map(row => row.offer.id)).toEqual([sale.id]);
    page.form.controls.residence.setValue('');
    expect(page.matchingOffers()).toEqual([]);
    expect(page.preferenceLabel()).toBe('');
  });

  it('keeps contact details when selecting a matching offer on the same route', async () => {
    const page = await harness.navigateByUrl('/inquiries?residence=one-bedroom', Inquiries);
    page.form.controls.fullName.setValue('Test Visitor');
    const next = await harness.navigateByUrl('/inquiries?offer=one-bedroom-sale', Inquiries);
    expect(next.form.controls.fullName.value).toBe('Test Visitor');
    expect(next.selectedOffer()?.id).toBe(sale.id);
    expect(next.preferenceContext().transactionType).toBe('sale');
  });

  it('reports required fields and does not review an empty form', async () => {
    const page = await harness.navigateByUrl('/inquiries', Inquiries);
    page.onReview();
    expect(page.fieldError('fullName')).not.toBeNull();
    expect(page.fieldError('email')).not.toBeNull();
    expect(page.fieldError('consentToContact')).not.toBeNull();
    expect(page.reviewed()).toBe(false);
  });

  it('reviews valid input without claiming that a request was submitted', async () => {
    const page = await harness.navigateByUrl('/inquiries', Inquiries);
    page.form.patchValue({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      consentToContact: true
    });
    page.onReview();
    harness.detectChanges();
    expect(page.reviewed()).toBe(true);
    expect(harness.routeNativeElement?.textContent)
      .toContain('No request has been sent.');
    page.form.controls.message.setValue('Different message');
    expect(page.reviewed()).toBe(false);
  });

  it('clears personal information while preserving a selected offer', async () => {
    const page = await harness.navigateByUrl('/inquiries?offer=one-bedroom-sale', Inquiries);
    page.form.patchValue({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      consentToContact: true
    });
    page.resetDetails();
    expect(page.form.controls.fullName.value).toBe('');
    expect(page.form.controls.consentToContact.value).toBe(false);
    expect(page.form.controls.residence.value).toBe(residence.id);
    expect(page.context().offerId).toBe(sale.id);
  });

  it('completes the reviewed demo request without sending data and clears state on edit', async () => {
    const page = await harness.navigateByUrl('/inquiries?residence=one-bedroom', Inquiries);
    page.form.patchValue({
      fullName: 'Test Visitor',
      email: 'visitor@example.com',
      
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
