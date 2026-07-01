export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
  // Added properties for luxury presentation
  condition?: string; // e.g. "Excellent", "Pristine", "Very Good"
  authenticity?: 'Verified' | 'Pending';
  shippingInfo?: string;
  returnPolicy?: string;
}

export interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
