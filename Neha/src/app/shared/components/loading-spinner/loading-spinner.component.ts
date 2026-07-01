import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-loading-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="d-flex flex-column align-items-center justify-content-center py-5 animate-fade-in">
      <div class="spinner-border mb-3" role="status" style="width: 3rem; height: 3rem; color: var(--gold); border-width: 3px;">
        <span class="visually-hidden">Loading...</span>
      </div>
      <p class="text-uppercase text-gold mb-0" style="font-size: 0.8rem; letter-spacing: 0.25em; font-family: 'Inter', sans-serif; font-weight: 500;">
        {{ message }}
      </p>
    </div>
  `
})
export class LoadingSpinnerComponent {
  @Input() message = 'Curating Collection...';
}
