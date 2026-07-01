import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Product } from '../../../core/models/product.model';
import { WishlistService } from '../../../core/services/wishlist.service';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  wishlistAnimationState = false;
  Math = Math;

  constructor(
    private wishlistService: WishlistService,
    private cartService: CartService
  ) {}

  isInWishlist(): boolean {
    return this.wishlistService.isInWishlist(this.product.id);
  }

  toggleWishlist(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.wishlistService.toggleWishlist(this.product);
    
    if (this.isInWishlist()) {
      this.wishlistAnimationState = true;
      setTimeout(() => this.wishlistAnimationState = false, 800);
    }
  }

  addToCart(event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.cartService.addToCart(this.product, 1);
    
    const btn = event.currentTarget as HTMLElement;
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa fa-check me-2"></i>Added';
    btn.classList.add('pulse-update');
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.classList.remove('pulse-update');
    }, 1500);
  }
}
