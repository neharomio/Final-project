import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    SectionHeaderComponent,
    EmptyStateComponent
  ],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  promoCode = '';
  promoDiscount = 0; // percentage
  promoError = '';
  promoSuccess = '';
  
  private sub!: Subscription;

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.sub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
    });
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }

  updateQuantity(productId: number, quantity: number): void {
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  applyPromo(): void {
    this.promoError = '';
    this.promoSuccess = '';
    const code = this.promoCode.trim().toUpperCase();

    if (code === 'VELVET10') {
      this.promoDiscount = 10;
      this.promoSuccess = 'Promo code applied! 10% discount subtracted.';
    } else if (code === 'COUTURE20') {
      this.promoDiscount = 20;
      this.promoSuccess = 'Promo code applied! 20% discount subtracted.';
    } else if (code === '') {
      this.promoError = 'Please enter a promo code.';
    } else {
      this.promoError = 'Invalid promo code. Try VELVET10 or COUTURE20.';
      this.promoDiscount = 0;
    }
  }

  getSubtotal(): number {
    return this.cartService.getSubtotal();
  }

  getDiscountAmount(): number {
    return (this.getSubtotal() * this.promoDiscount) / 100;
  }

  getTaxEstimate(): number {
    const taxableAmount = Math.max(0, this.getSubtotal() - this.getDiscountAmount());
    return taxableAmount * 0.0825;
  }

  getShippingEstimate(): number {
    return this.cartService.getShippingEstimate();
  }

  getTotal(): number {
    const baseTotal = this.getSubtotal() - this.getDiscountAmount() + this.getShippingEstimate() + this.getTaxEstimate();
    return Math.max(0, baseTotal);
  }
}
