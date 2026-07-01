import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Product, ProductResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly apiUrl = 'https://dummyjson.com/products';
  
  private readonly allowedCategories = [
    'womens-dresses',
    'womens-shoes',
    'womens-bags',
    'womens-jewellery',
    'womens-watches',
    'mens-shirts',
    'mens-shoes',
    'mens-watches',
    'sunglasses',
    'tops',
    'fragrances'
  ];

  constructor(private http: HttpClient) {}

  private mapProduct(p: any): Product {
    return {
      id: p.id,
      title: p.title,
      description: p.description,
      price: p.price,
      discountPercentage: p.discountPercentage,
      rating: p.rating,
      stock: p.stock,
      brand: p.brand ? p.brand : 'Velvet Curated',
      category: p.category,
      thumbnail: p.thumbnail,
      images: p.images && p.images.length > 0 ? p.images : [p.thumbnail],
      condition: this.getRandomCondition(p.id),
      authenticity: 'Verified',
      shippingInfo: 'Complimentary Insured Shipping',
      returnPolicy: '7-day Hassle-free Returns'
    };
  }

  private getRandomCondition(id: number): string {
    const conditions = ['Pristine', 'Excellent', 'Very Good', 'Good'];
    return conditions[id % conditions.length];
  }

  getProducts(limit = 100, skip = 0): Observable<ProductResponse> {
    return this.http.get<any>(`${this.apiUrl}?limit=${limit}&skip=${skip}`).pipe(
      map(res => {
        const filtered = (res.products || [])
          .filter((p: any) => this.allowedCategories.includes(p.category))
          .map((p: any) => this.mapProduct(p));
        return {
          products: filtered,
          total: filtered.length,
          skip: res.skip,
          limit: res.limit
        };
      })
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<any>(`${this.apiUrl}/${id}`).pipe(
      map(p => this.mapProduct(p))
    );
  }

  getCategories(): Observable<string[]> {
    return this.http.get<any>(`${this.apiUrl}/categories`).pipe(
      map((cats: any) => {
        let categoriesList: any[] = [];
        if (Array.isArray(cats)) {
          categoriesList = cats;
        } else if (cats && Array.isArray(cats.categories)) {
          categoriesList = cats.categories;
        }
        
        const categories = categoriesList.map((c: any) => typeof c === 'object' ? c.slug : c);
        return categories.filter(c => this.allowedCategories.includes(c));
      })
    );
  }

  searchProducts(query: string): Observable<ProductResponse> {
    return this.http.get<any>(`${this.apiUrl}/search?q=${query}`).pipe(
      map(res => {
        const filtered = (res.products || [])
          .filter((p: any) => this.allowedCategories.includes(p.category))
          .map((p: any) => this.mapProduct(p));
        return {
          products: filtered,
          total: filtered.length,
          skip: res.skip,
          limit: res.limit
        };
      })
    );
  }

  getProductsByCategory(category: string): Observable<ProductResponse> {
    return this.http.get<any>(`${this.apiUrl}/category/${category}`).pipe(
      map(res => {
        const mapped = (res.products || []).map((p: any) => this.mapProduct(p));
        return {
          products: mapped,
          total: mapped.length,
          skip: res.skip,
          limit: res.limit
        };
      })
    );
  }

  getSimilarProducts(category: string, currentProductId: number): Observable<Product[]> {
    return this.getProductsByCategory(category).pipe(
      map(res => res.products.filter(p => p.id !== currentProductId).slice(0, 4))
    );
  }
}
