import { CartItem } from './cart-item.model';

export interface Order {
  id: string;
  date: string;
  status: 'Placed' | 'Authentication Verified' | 'Packed' | 'Shipped' | 'Delivered';
  items: CartItem[];
  total: number;
  shippingAddress: {
    name: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  paymentMethod: string;
}
