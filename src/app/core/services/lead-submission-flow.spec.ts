import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { LeadDraft } from '../models/lead.model';
import type { LeadSubmissionResult } from '../models/lead-submission.model';
import { LeadSubmissionFlow } from './lead-submission-flow';
import { LeadSubmissionService } from './lead-submission';

const draft: LeadDraft = {
  context: { source: 'contact', intent: 'general', isPreview: false },
  contact: { fullName: 'Test Visitor', email: 'visitor@example.com', phone: '', preferredMethod: 'email' },
  message: 'Test', consentToContact: true
};

describe('LeadSubmissionFlow', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('completes preview locally, prevents duplicate submission and resets explicitly', () => {
    const submit = vi.fn(() => of<LeadSubmissionResult>({ status: 'preview' }));
    TestBed.configureTestingModule({ providers: [
      LeadSubmissionFlow, { provide: LeadSubmissionService, useValue: { mode: 'preview', submit } }
    ] });
    const flow = TestBed.inject(LeadSubmissionFlow);
    flow.submit(draft);
    flow.submit(draft);
    expect(flow.state()).toEqual({ status: 'preview' });
    expect(submit).toHaveBeenCalledTimes(1);
    flow.reset();
    expect(flow.state()).toEqual({ status: 'idle' });
  });

  it('blocks double clicks and reuses a request id after an uncertain failure', () => {
    const key = '2b84e598-240d-4eee-a3d5-6f14750998a0';
    vi.stubGlobal('crypto', { randomUUID: () => key });
    const first = new Subject<LeadSubmissionResult>();
    const second = new Subject<LeadSubmissionResult>();
    const submit = vi.fn()
      .mockReturnValueOnce(first.asObservable())
      .mockReturnValueOnce(second.asObservable());
    TestBed.configureTestingModule({ providers: [
      LeadSubmissionFlow, { provide: LeadSubmissionService, useValue: { mode: 'http', submit } }
    ] });
    const flow = TestBed.inject(LeadSubmissionFlow);
    flow.submit(draft);
    expect(flow.busy()).toBe(true);
    flow.submit(draft);
    expect(submit).toHaveBeenCalledTimes(1);
    first.next({ status: 'error', message: 'Uncertain', retryable: true });
    first.complete();
    flow.submit(draft);
    expect(submit).toHaveBeenNthCalledWith(1, draft, key);
    expect(submit).toHaveBeenNthCalledWith(2, draft, key);
    second.next({ status: 'accepted', reference: 'LEAD-001' });
    second.complete();
    expect(flow.completed()).toBe(true);
  });
});
