import { Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { LeadContext } from '../../../core/models/lead.model';
import { conversionLinks } from '../../../core/utils/conversion-navigation.utils';
import { LeadSubmissionFlow } from '../../../core/services/lead-submission-flow';

@Component({
  selector: 'app-lead-submission-panel',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './lead-submission-panel.html',
  styleUrl: './lead-submission-panel.scss'
})
export class LeadSubmissionPanel {
  readonly flow = inject(LeadSubmissionFlow);
  readonly viewing = input(false);
  readonly context = input<LeadContext | null>(null);
  readonly nextSteps = computed(() => conversionLinks(this.context()));
  readonly submissionRequested = output<void>();
}
