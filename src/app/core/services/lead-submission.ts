import { isPlatformBrowser } from '@angular/common';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable, Injector, PLATFORM_ID } from '@angular/core';
import { catchError, map, of, timeout, type Observable } from 'rxjs';
import { LEAD_PROPERTY_PREVIEW_MODE, LEAD_SUBMISSION_SETTINGS } from '../config/lead-submission.config';
import type { LeadDraft } from '../models/lead.model';
import type { LeadSubmissionResult } from '../models/lead-submission.model';
import { validateLeadDraft } from '../utils/lead-validation.utils';
import { localCalendarDate } from '../utils/viewing-request.utils';
import { buildLeadPayload, effectiveLeadMode, isLeadEndpoint, isLeadReceipt } from '../utils/lead-submission.utils';

function failure(message: string, retryable = false): LeadSubmissionResult {
  return { status: 'error', message, retryable };
}

const uncertain = 'We could not confirm whether your request was received. Retry the same request or contact the property team.';

@Injectable({ providedIn: 'root' })
export class LeadSubmissionService {
  private readonly injector = inject(Injector);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly settings = inject(LEAD_SUBMISSION_SETTINGS);
  readonly mode = effectiveLeadMode(this.settings.mode, inject(LEAD_PROPERTY_PREVIEW_MODE));

  submit(draft: LeadDraft, requestId?: string): Observable<LeadSubmissionResult> {
    const result = validateLeadDraft(
      draft, draft.context.intent === 'viewing' ? localCalendarDate() : undefined
    );
    if (!result.valid) return of(failure('Please review your contact and request details.'));
    if (this.mode === 'disabled') return of(failure('Online submission is not enabled.'));
    if (this.mode === 'preview') return of({ status: 'preview' });

    if (!isPlatformBrowser(this.platformId) || draft.context.isPreview) {
      return of(failure('This request cannot be sent from a preview or server-rendered page.'));
    }
    if (!isLeadEndpoint(this.settings.endpoint) ||
        !Number.isFinite(this.settings.timeoutMs) || this.settings.timeoutMs <= 0 ||
        !requestId || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)) {
      return of(failure('Lead submission is not configured. Please contact the property team.'));
    }

    const http = this.injector.get(HttpClient, null);
    if (!http) return of(failure('HTTP submission is not configured.'));

    return http.post<unknown>(
      this.settings.endpoint,
      buildLeadPayload(draft, requestId),
      { headers: { 'Idempotency-Key': requestId } }
    ).pipe(
      timeout(this.settings.timeoutMs),
      map((receipt): LeadSubmissionResult => isLeadReceipt(receipt)
        ? { status: 'accepted', reference: receipt.reference }
        : failure(uncertain, true)),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse &&
            [400, 401, 403, 404, 409, 413, 422].includes(error.status)) {
          return of(failure('The request could not be accepted. Review your details or contact the property team.'));
        }
        return of(failure(uncertain, true));
      })
    );
  }
}
