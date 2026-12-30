import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { beforeEach, describe, expect, it } from 'vitest';
import { contactInquiryGuard } from './contact-inquiry.guard';

@Component({ standalone: true, template: 'Contact' })
class ContactStub {}
@Component({ standalone: true, template: 'Inquiries' })
class InquiryStub {}

describe('contactInquiryGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([
        { path: 'contact', component: ContactStub, canActivate: [contactInquiryGuard],
          runGuardsAndResolvers: 'paramsOrQueryParamsChange' },
        { path: 'inquiries', component: InquiryStub }
      ])]
    });
  });

  it('keeps general contact and forwards legacy commercial requests', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/contact', ContactStub);
    await harness.navigateByUrl('/contact?enquiry=pricing&offer=one-bedroom-sale&transaction=sale',
      InquiryStub);
    const router = TestBed.inject(Router);
    expect(router.parseUrl(router.url).queryParams).toEqual({
      enquiry: 'pricing', offer: 'one-bedroom-sale', transaction: 'sale'
    });
    expect(router.url).toMatch(/^\/inquiries\?/);
  });
});
