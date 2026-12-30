import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { afterEach, describe, expect, it } from 'vitest';
import { LEAD_PROPERTY_PREVIEW_MODE, LEAD_SUBMISSION_SETTINGS } from '../config/lead-submission.config';
import type { LeadDraft } from '../models/lead.model';
import type { LeadSubmissionConfig } from '../models/lead-submission.model';
import { LeadSubmissionService } from './lead-submission';

const draft: LeadDraft = {
  context: { source: 'contact', intent: 'general', isPreview: false },
  contact: { fullName: 'Test Visitor', email: 'visitor@example.com', phone: '', preferredMethod: 'email' },
  message: 'Test message', consentToContact: true
};
const key = '2b84e598-240d-4eee-a3d5-6f14750998a0';
const endpoint = '/api/leads';
function setup(mode: LeadSubmissionConfig['mode'], propertyPreview = false, api = endpoint, platform = 'browser') {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(), provideHttpClientTesting(),
      { provide: PLATFORM_ID, useValue: platform },
      { provide: LEAD_PROPERTY_PREVIEW_MODE, useValue: propertyPreview },
      { provide: LEAD_SUBMISSION_SETTINGS, useValue: { mode, endpoint: api, timeoutMs: 1000 } }
    ]
  });
  return { service: TestBed.inject(LeadSubmissionService), http: TestBed.inject(HttpTestingController) };
}

describe('LeadSubmissionService', () => {
  afterEach(() => TestBed.inject(HttpTestingController).verify());

  it('never sends a preview request, even with HTTP configured', async () => {
    const { service, http } = setup('http', true);
    expect(await firstValueFrom(service.submit(draft, key))).toEqual({ status: 'preview' });
    http.expectNone(endpoint);
  });
  it('does not send when disabled', async () => {
    const { service, http } = setup('disabled');
    expect((await firstValueFrom(service.submit(draft, key))).status).toBe('error');
    http.expectNone(endpoint);
  });
  it('requires valid input and consent before making a request', async () => {
    const { service, http } = setup('http');
    expect((await firstValueFrom(service.submit({ ...draft, consentToContact: false }, key))).status).toBe('error');
    http.expectNone(endpoint);
  });
  it('fails closed for an invalid endpoint', async () => {
    const { service, http } = setup('http', false, '//unsafe.example/leads');
    expect((await firstValueFrom(service.submit(draft, key))).status).toBe('error');
    http.expectNone(() => true);
  });
  it('blocks requests during server rendering', async () => {
    const { service, http } = setup('http', false, endpoint, 'server');
    expect((await firstValueFrom(service.submit(draft, key))).status).toBe('error');
    http.expectNone(endpoint);
  });
  it('POSTs the validated payload with an idempotency key and accepts a valid receipt', async () => {
    const { service, http } = setup('http');
    const result = firstValueFrom(service.submit(draft, key));
    const req = http.expectOne(endpoint);
    expect(req.request.method).toBe('POST');
    expect(req.request.headers.get('Idempotency-Key')).toBe(key);
    expect(req.request.body.requestId).toBe(key);
    expect(req.request.body.contact.email).toBe('visitor@example.com');
    req.flush({ status: 'accepted', reference: 'LEAD-001' });
    expect(await result).toEqual({ status: 'accepted', reference: 'LEAD-001' });
  });
  it('does not claim success for an invalid 2xx receipt', async () => {
    const { service, http } = setup('http');
    const result = firstValueFrom(service.submit(draft, key));
    http.expectOne(endpoint).flush({ ok: true });
    expect(await result).toMatchObject({ status: 'error', retryable: true });
  });
  it('marks uncertain server failures as retryable without exposing response details', async () => {
    const { service, http } = setup('http');
    const result = firstValueFrom(service.submit(draft, key));
    http.expectOne(endpoint).flush({ internal: 'private server error' }, { status: 503, statusText: 'Unavailable' });
    expect(await result).toMatchObject({ status: 'error', retryable: true });
    expect(JSON.stringify(await result)).not.toContain('private server error');
  });
  it('does not retry a rejected request automatically', async () => {
    const { service, http } = setup('http');
    const result = firstValueFrom(service.submit(draft, key));
    http.expectOne(endpoint).flush({}, { status: 422, statusText: 'Unprocessable' });
    expect(await result).toMatchObject({ status: 'error', retryable: false });
  });
});
