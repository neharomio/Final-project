import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

interface HomeCategory {
  name: string;
  slug: string;
  icon: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ProductCardComponent,
    SectionHeaderComponent,
    LoadingSpinnerComponent
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  featuredProducts: Product[] = [];
  isLoading = true;

  categories: HomeCategory[] = [
    { name: 'Dresses', slug: 'womens-dresses', icon: 'fa-shirt', image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=60' },
    { name: 'Bags & Purses', slug: 'womens-bags', icon: 'fa-bag-shopping', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&auto=format&fit=crop&q=60' },
    { name: 'Fine Jewelry', slug: 'womens-jewellery', icon: 'fa-gem', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop&q=60' },
    { name: 'Watches', slug: 'womens-watches', icon: 'fa-stopwatch', image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&auto=format&fit=crop&q=60' },
    { name: 'Shoes', slug: 'womens-shoes', icon: 'fa-shoe-prints', image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&auto=format&fit=crop&q=60' },
    { name: 'Fragrances', slug: 'fragrances', icon: 'fa-spray-can-sparkles', image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop&q=60' }
  ];

  testimonials = [
    {
      quote: "Velvet Couture has completely transformed how I buy luxury. The authentication is meticulous and the condition is pristine.",
      author: "Alexandria V.",
      role: "Vogue Contributor"
    },
    {
      quote: "Selling my vintage Dior bag was seamless. They handle everything with concierge care. Absolute gold standard.",
      author: "Julien M.",
      role: "Luxury Collector"
    },
    {
      quote: "The curated selections are incredible. I found a rare Chanel tweed jacket in perfect condition. Unbelievable.",
      author: "Elena R.",
      role: "Stylist"
    }
  ];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts(): void {
    this.productService.getProducts(12).subscribe({
      next: (res) => {
        this.featuredProducts = res.products.slice(0, 8);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load featured products', err);
        this.isLoading = false;
      }
    });
  }
}
