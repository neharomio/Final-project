import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-center mb-5 animate-fade-in-up">
      <span *ngIf="eyebrow" class="text-uppercase text-gold d-block mb-2" style="font-size: 0.85rem; letter-spacing: 0.25em; font-family: 'Inter', sans-serif; font-weight: 500;">
        {{ eyebrow }}
      </span>
      <h2 class="display-5 text-ivory mb-3 position-relative d-inline-block luxury-heading">
        {{ heading }}
        <span class="d-block mx-auto mt-2" style="width: 50px; height: 1.5px; background: var(--gold); opacity: 0.7;"></span>
      </h2>
      <p *ngIf="description" class="lead text-muted mx-auto mt-3" style="max-width: 600px; font-size: 0.95rem; line-height: 1.6;">
        {{ description }}
      </p>
    </div>
  `
})
export class SectionHeaderComponent {
  @Input() eyebrow?: string;
  @Input() heading!: string;
  @Input() description?: string;
}
