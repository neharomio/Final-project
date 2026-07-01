import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Order } from '../models/order.model';
import { CartItem } from '../models/cart-item.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private readonly storageKey = 'velvet_orders';
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  orders$: Observable<Order[]> = this.ordersSubject.asObservable();

  constructor() {
    this.loadOrders();
  }

  private loadOrders(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.ordersSubject.next(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load orders from localStorage', e);
    }
  }

  private saveOrders(orders: Order[]): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(orders));
      this.ordersSubject.next(orders);
    } catch (e) {
      console.error('Failed to save orders to localStorage', e);
    }
  }

  getOrders(): Order[] {
    return this.ordersSubject.value;
  }

  getOrderById(id: string): Order | undefined {
    return this.getOrders().find(o => o.id === id);
  }

  placeOrder(shippingAddress: any, paymentDetails: any, items: CartItem[], total: number): Observable<Order> {
    const newOrder: Order = {
      id: 'VC-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      status: 'Placed',
      items: [...items],
      total,
      shippingAddress: {
        name: shippingAddress.name,
        email: shippingAddress.email,
        phone: shippingAddress.phone,
        address: `${shippingAddress.address}, ${shippingAddress.city}`,
        city: shippingAddress.city,
        state: shippingAddress.state,
        postalCode: shippingAddress.postalCode,
        country: shippingAddress.country
      },
      paymentMethod: paymentDetails.paymentMethod || 'Credit Card'
    };

    const currentOrders = [newOrder, ...this.getOrders()];
    this.saveOrders(currentOrders);
    return of(newOrder);
  }

  getOrdersByUser(email: string): Observable<Order[]> {
    const userOrders = this.getOrders().filter(o => o.shippingAddress.email === email);
    return of(userOrders);
  }
}
