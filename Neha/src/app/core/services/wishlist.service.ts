import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private readonly storageKey = 'velvet_wishlist';
  private wishlistSubject = new BehaviorSubject<Product[]>([]);
  wishlist$: Observable<Product[]> = this.wishlistSubject.asObservable();

  constructor() {
    this.loadWishlist();
  }

  private loadWishlist(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.wishlistSubject.next(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load wishlist from localStorage', e);
    }
  }

  private saveWishlist(items: Product[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(items));
      this.wishlistSubject.next(items);
    } catch (e) {
      console.error('Failed to save wishlist to localStorage', e);
    }
  }

  getWishlist(): Product[] {
    return this.wishlistSubject.value;
  }

  addToWishlist(product: Product): void {
    if (this.isInWishlist(product.id)) return;
    const current = [...this.getWishlist(), product];
    this.saveWishlist(current);
  }

  removeFromWishlist(productId: number): void {
    const current = this.getWishlist().filter(item => item.id !== productId);
    this.saveWishlist(current);
  }

  toggleWishlist(product: Product): void {
    if (this.isInWishlist(product.id)) {
      this.removeFromWishlist(product.id);
    } else {
      this.addToWishlist(product);
    }
  }

  isInWishlist(productId: number): boolean {
    return this.getWishlist().some(item => item.id === productId);
  }

  getWishlistCount(): Observable<number> {
    return this.wishlist$.pipe(
      map(items => items.length)
    );
  }
}
