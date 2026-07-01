import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="text-center py-5 glass-panel mx-auto animate-fade-in-up" style="max-width: 500px;">
      <div class="mb-4">
        <i [class]="'fa ' + icon + ' fa-3x text-gold opacity-50 animate-float d-inline-block'"></i>
      </div>
      <h3 class="h4 text-ivory mb-2 luxury-heading">{{ title }}</h3>
      <p class="text-muted mb-4 px-3" style="font-size: 0.9rem; line-height: 1.6;">
        {{ message }}
      </p>
      <a *ngIf="buttonText && buttonRoute" [routerLink]="buttonRoute" class="btn btn-luxury">
        {{ buttonText }}
      </a>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() icon = 'fa-shopping-bag';
  @Input() title = 'Your cart is empty';
  @Input() message = 'Discover rare finds and timeless classics to add to your collection.';
  @Input() buttonText = 'Shop Collection';
  @Input() buttonRoute = '/shop';
}
