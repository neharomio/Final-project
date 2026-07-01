import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { Order } from '../../core/models/order.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    SectionHeaderComponent,
    EmptyStateComponent
  ],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit, OnDestroy {
  orders: Order[] = [];
  isLoading = true;
  private userSub!: Subscription;

  constructor(
    private authService: AuthService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    if (this.authService.getCurrentUser() === null) {
      this.router.navigate(['/login']);
      return;
    }

    this.userSub = this.authService.currentUser$.subscribe(user => {
      if (user) {
        this.loadOrders(user.email);
      } else {
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.userSub) this.userSub.unsubscribe();
  }

  loadOrders(email: string): void {
    this.orderService.getOrdersByUser(email).subscribe({
      next: (res) => {
        this.orders = res.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load order history', err);
        this.isLoading = false;
      }
    });
  }

  getStepClass(status: string, step: number): string {
    const statusMap: { [key: string]: number } = {
      'placed': 1,
      'processing': 2,
      'shipped': 3,
      'delivered': 4
    };
    const currentNum = statusMap[status.toLowerCase()] || 1;
    
    if (currentNum > step) {
      return 'completed';
    } else if (currentNum === step) {
      return 'active';
    }
    return '';
  }
}
