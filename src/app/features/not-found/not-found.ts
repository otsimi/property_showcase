import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ArrowUpRight, Building2, ChevronRight, LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss'
})
export class NotFound {
  readonly ArrowUpRight = ArrowUpRight;
  readonly Building2 = Building2;
  readonly ChevronRight = ChevronRight;
}
