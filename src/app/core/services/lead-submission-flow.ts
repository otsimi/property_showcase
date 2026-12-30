import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { Subscription } from 'rxjs';
import type { LeadDraft } from '../models/lead.model';
import type { LeadSubmissionState } from '../models/lead-submission.model';
import { LeadSubmissionService } from './lead-submission';

 /** Provided by each form component, never globally shared across pages. */
@Injectable()
export class LeadSubmissionFlow {
  private readonly service = inject(LeadSubmissionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly stateSignal = signal<LeadSubmissionState>({ status: 'idle' });
  private requestId: string | undefined;
  private subscription: Subscription | undefined;

  readonly state = this.stateSignal.asReadonly();
  readonly mode = this.service.mode;
  readonly busy = computed(() => this.state().status === 'submitting');
  readonly completed = computed(() => {
    const status = this.state().status;
    return status === 'preview' || status === 'accepted';
  });

  submit(draft: LeadDraft): void {
    if (this.busy() || this.completed()) return;
    if (this.mode === 'http' && !this.requestId) {
      // The UUID survives a retry of the same reviewed draft.
      this.requestId = globalThis.crypto?.randomUUID?.();
      if (!this.requestId) {
        this.stateSignal.set({
          status: 'error', message: 'A secure browser context is required to send a request.', retryable: false
        });
        return;
      }
    }
    this.stateSignal.set({ status: 'submitting' });
    this.subscription = this.service.submit(draft, this.requestId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(result => this.stateSignal.set(result));
  }

  /** Call only after genuine data changes or an explicit reset. */
  reset(): void {
    this.subscription?.unsubscribe();
    this.subscription = undefined;
    this.requestId = undefined;
    this.stateSignal.set({ status: 'idle' });
  }
}
