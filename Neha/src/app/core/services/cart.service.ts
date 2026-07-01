import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { CartItem } from '../models/cart-item.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private readonly storageKey = 'velvet_cart';
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$: Observable<CartItem[]> = this.cartSubject.asObservable();

  constructor() {
    this.loadCart();
  }

  private loadCart(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.cartSubject.next(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
    }
  }

  private saveCart(items: CartItem[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
      this.cartSubject.next(items);
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }

  getCartItems(): CartItem[] {
    return this.cartSubject.value;
  }

  addToCart(product: Product, quantity = 1): void {
    const current = [...this.getCartItems()];
    const existingIndex = current.findIndex(item => item.product.id === product.id);
    
    if (existingIndex > -1) {
      current[existingIndex] = {
        ...current[existingIndex],
        quantity: current[existingIndex].quantity + quantity
      };
    } else {
      current.push({ product, quantity });
    }
    
    this.saveCart(current);
  }

  removeFromCart(productId: number): void {
    const current = this.getCartItems().filter(item => item.product.id !== productId);
    this.saveCart(current);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const current = this.getCartItems().map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity };
      }
      return item;
    });
    this.saveCart(current);
  }

  clearCart(): void {
    this.saveCart([]);
  }

  getCartCount(): Observable<number> {
    return this.cart$.pipe(
      map(items => items.reduce((acc, item) => acc + item.quantity, 0))
    );
  }

  getSubtotal(): number {
    return this.getCartItems().reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }

  getShippingEstimate(): number {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal > 500 ? 0 : 50; // Free shipping over $500, otherwise $50
  }

  getTotal(): number {
    return this.getSubtotal() + this.getShippingEstimate();
  }
}
