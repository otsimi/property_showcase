import { signal, type WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';
import { LeadSubmissionFlow } from '../../../core/services/lead-submission-flow';
import type { LeadSubmissionState } from '../../../core/models/lead-submission.model';
import { LeadSubmissionPanel } from './lead-submission-panel';

describe('Lead submission next steps', () => {
  let state: WritableSignal<LeadSubmissionState>;
  beforeEach(async () => {
    state = signal<LeadSubmissionState>({ status: 'preview' });
    await TestBed.configureTestingModule({
      imports: [LeadSubmissionPanel],
      providers: [
        provideRouter([]),
        { provide: LeadSubmissionFlow, useValue: {
          mode: 'preview', state: state.asReadonly(),
          completed: () => state().status === 'preview' || state().status === 'accepted'
        } }
      ]
    }).compileComponents();
  });

  it('preserves residence and transaction and never forwards a pricing offer into viewing', () => {
    const fixture = TestBed.createComponent(LeadSubmissionPanel);
    fixture.componentRef.setInput('context', {
      source: 'inquiries', intent: 'pricing', isPreview: true,
      residenceId: 'one-bedroom', transactionType: 'sale', offerId: 'offer-one'
    });
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('a[href="/residences/one-bedroom"]')).not.toBeNull();
    const viewing = root.querySelector<HTMLAnchorElement>('a[href^="/book-viewing"]');
    expect(viewing?.search).toContain('residence=one-bedroom');
    expect(viewing?.search).toContain('transaction=sale');
    expect(viewing?.search).not.toContain('offer=');
  });

  it('offers availability after a viewing request and hides navigation while still submitting', () => {
    const fixture = TestBed.createComponent(LeadSubmissionPanel);
    fixture.componentRef.setInput('viewing', true);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('a[href^="/inquiries"]')).not.toBeNull();
    state.set({ status: 'submitting' });
    fixture.detectChanges();
    expect(root.querySelector('.submission-next-steps')).toBeNull();
  });
});
