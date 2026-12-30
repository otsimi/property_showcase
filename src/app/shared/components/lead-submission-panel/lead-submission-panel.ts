import { Component, inject, input, output } from '@angular/core';
import { LeadSubmissionFlow } from '../../../core/services/lead-submission-flow';

@Component({
  selector: 'app-lead-submission-panel',
  standalone: true,
  templateUrl: './lead-submission-panel.html',
  styleUrl: './lead-submission-panel.scss'
})
export class LeadSubmissionPanel {
  readonly flow = inject(LeadSubmissionFlow);
  readonly viewing = input(false);
  readonly submissionRequested = output<void>();
}
