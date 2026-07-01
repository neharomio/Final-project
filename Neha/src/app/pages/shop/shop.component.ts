import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { SectionHeaderComponent } from '../../shared/components/section-header/section-header.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    ProductCardComponent,
    SectionHeaderComponent,
    EmptyStateComponent
  ],
  templateUrl: './shop.component.html',
  styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];
  brands: string[] = [];
  
  isLoading = true;

  // Filter Models
  searchQuery = '';
  selectedCategory = '';
  selectedBrand = '';
  selectedCondition = '';
  minPrice: number | null = null;
  maxPrice: number | null = null;
  sortBy = 'featured';

  conditions = ['Pristine', 'Excellent', 'Very Good', 'Good'];

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories(): void {
    this.productService.getCategories().subscribe(cats => {
      this.categories = cats;
    });
  }

  loadProducts(): void {
    this.productService.getProducts(100).subscribe({
      next: (res) => {
        this.products = res.products;
        
        // Extract unique brands
        const uniqueBrands = new Set(this.products.map(p => p.brand));
        this.brands = Array.from(uniqueBrands).sort();

        // Check query parameters (e.g. from Home category clicks)
        this.route.queryParams.subscribe(params => {
          if (params['category']) {
            this.selectedCategory = params['category'];
          }
          if (params['brand']) {
            this.selectedBrand = params['brand'];
          }
          this.applyFilters();
        });

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load products', err);
        this.isLoading = false;
      }
    });
  }

  applyFilters(): void {
    let result = [...this.products];

    // Search Query
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (this.selectedCategory) {
      result = result.filter(p => p.category === this.selectedCategory);
    }

    // Brand
    if (this.selectedBrand) {
      result = result.filter(p => p.brand === this.selectedBrand);
    }

    // Condition
    if (this.selectedCondition) {
      result = result.filter(p => p.condition === this.selectedCondition);
    }

    // Min Price
    if (this.minPrice !== null && this.minPrice !== undefined) {
      result = result.filter(p => p.price >= (this.minPrice ?? 0));
    }

    // Max Price
    if (this.maxPrice !== null && this.maxPrice !== undefined) {
      result = result.filter(p => p.price <= (this.maxPrice ?? Infinity));
    }

    // Sort By
    if (this.sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // 'featured'
      result.sort((a, b) => a.id - b.id);
    }

    this.filteredProducts = result;
  }

  clearFilters(): void {
    this.searchQuery = '';
    this.selectedCategory = '';
    this.selectedBrand = '';
    this.selectedCondition = '';
    this.minPrice = null;
    this.maxPrice = null;
    this.sortBy = 'featured';
    
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {},
      replaceUrl: true
    });

    this.applyFilters();
  }

  removeCategoryFilter(): void {
    this.selectedCategory = '';
    this.applyFilters();
  }

  removeBrandFilter(): void {
    this.selectedBrand = '';
    this.applyFilters();
  }

  removeConditionFilter(): void {
    this.selectedCondition = '';
    this.applyFilters();
  }

  removePriceFilter(): void {
    this.minPrice = null;
    this.maxPrice = null;
    this.applyFilters();
  }
}
