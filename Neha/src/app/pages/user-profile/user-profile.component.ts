import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { OrderService } from '../../core/services/order.service';
import { User } from '../../core/models/user.model';
import { Order } from '../../core/models/order.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    SectionHeaderComponent
  ],
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit, OnDestroy {
  currentUser: User | null = null;
  profileForm!: FormGroup;
  passwordForm!: FormGroup;
  recentOrders: Order[] = [];

  isEditing = false;
  successMsg = '';
  errorMsg = '';
  
  private userSub!: Subscription;

  constructor(
    private fb: FormBuilder,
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
      this.currentUser = user;
      if (user) {
        this.initForms(user);
        this.loadRecentOrders(user.email);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.userSub) this.userSub.unsubscribe();
  }

  initForms(user: User): void {
    this.profileForm = this.fb.group({
      name: [user.name, [Validators.required, Validators.minLength(2)]],
      email: [user.email, [Validators.required, Validators.email]],
      address: [user.address || ''],
      city: [user.city || ''],
      postalCode: [user.postalCode || ''],
      country: [user.country || 'United States']
    });

    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmNewPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('newPassword')?.value === g.get('confirmNewPassword')?.value
      ? null : { mismatch: true };
  }

  loadRecentOrders(email: string): void {
    this.orderService.getOrdersByUser(email).subscribe(orders => {
      this.recentOrders = orders.slice(0, 3);
    });
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    this.successMsg = '';
    this.errorMsg = '';
    if (!this.isEditing && this.currentUser) {
      this.initForms(this.currentUser);
    }
  }

  isInvalidProfile(field: string): boolean {
    const control = this.profileForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  isInvalidPassword(field: string): boolean {
    const control = this.passwordForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onProfileSubmit(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const updatedUser: User = {
      ...this.currentUser!,
      ...this.profileForm.value
    };

    try {
      this.authService.updateProfile(updatedUser);
      this.successMsg = 'Profile details updated successfully!';
      this.isEditing = false;
      setTimeout(() => this.successMsg = '', 3000);
    } catch (err) {
      this.errorMsg = 'Failed to update profile details.';
    }
  }

  onPasswordSubmit(): void {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.successMsg = '';
    this.errorMsg = '';
    const { currentPassword, newPassword } = this.passwordForm.value;

    this.authService.changePassword(this.currentUser!.email, currentPassword, newPassword).subscribe({
      next: (res) => {
        if (res) {
          this.successMsg = 'Password changed successfully!';
          this.passwordForm.reset();
          setTimeout(() => this.successMsg = '', 3000);
        } else {
          this.errorMsg = 'Incorrect current password.';
        }
      },
      error: () => {
        this.errorMsg = 'An error occurred. Please try again.';
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
