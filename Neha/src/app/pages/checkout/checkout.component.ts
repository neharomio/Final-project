import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { CartItem } from '../../core/models/cart-item.model';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    SectionHeaderComponent
  ],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  checkoutForm!: FormGroup;
  cartItems: CartItem[] = [];
  
  currentStep = 1; // 1: Shipping, 2: Payment, 3: Completed
  submittedOrder: any = null;

  private sub!: Subscription;

  constructor(
    private fb: FormBuilder,
    public cartService: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    if (this.cartItems.length === 0 && this.currentStep !== 3) {
      this.router.navigate(['/cart']);
      return;
    }

    this.initForm();
  }

  ngOnDestroy(): void {
    if (this.sub) this.sub.unsubscribe();
  }

  initForm(): void {
    this.checkoutForm = this.fb.group({
      // Shipping
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]],
      city: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{5}(-[0-9]{4})?$')]],
      country: ['United States', [Validators.required]],
      
      // Payment
      cardholderName: ['', [Validators.required, Validators.minLength(4)]],
      cardNumber: ['', [Validators.required, Validators.pattern('^[0-9]{16}$')]],
      expirationDate: ['', [Validators.required, Validators.pattern('^(0[1-9]|1[0-2])\\/?([0-9]{2})$')]],
      securityCode: ['', [Validators.required, Validators.pattern('^[0-9]{3,4}$')]]
    });
  }

  isInvalid(controlName: string): boolean {
    const control = this.checkoutForm.get(controlName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  nextStep(): void {
    if (this.currentStep === 1) {
      const shippingFields = ['firstName', 'lastName', 'email', 'address', 'city', 'zipCode', 'country'];
      let valid = true;
      shippingFields.forEach(field => {
        const control = this.checkoutForm.get(field);
        if (control) {
          control.markAsTouched();
          if (control.invalid) valid = false;
        }
      });
      
      if (valid) {
        this.currentStep = 2;
      }
    }
  }

  prevStep(): void {
    if (this.currentStep === 2) {
      this.currentStep = 1;
    }
  }

  submitOrder(): void {
    if (this.checkoutForm.invalid) {
      this.checkoutForm.markAllAsTouched();
      return;
    }

    const formVal = this.checkoutForm.value;
    const shippingAddressObj = {
      name: `${formVal.firstName} ${formVal.lastName}`,
      email: formVal.email,
      phone: '+1 555-0199',
      address: formVal.address,
      city: formVal.city,
      state: formVal.city,
      postalCode: formVal.zipCode,
      country: formVal.country
    };
    
    const paymentDetailsObj = {
      paymentMethod: `Card ending in ${formVal.cardNumber.slice(-4)}`
    };
    
    const subtotal = this.cartService.getSubtotal();
    const shipping = this.cartService.getShippingEstimate();
    const tax = subtotal * 0.0825;
    const total = subtotal + shipping + tax;

    this.orderService.placeOrder(
      shippingAddressObj,
      paymentDetailsObj,
      this.cartItems,
      total
    ).subscribe({
      next: (order) => {
        this.submittedOrder = order;
        this.cartService.clearCart();
        this.currentStep = 3;
      },
      error: (err) => {
        console.error('Failed to submit order', err);
      }
    });
  }
}
