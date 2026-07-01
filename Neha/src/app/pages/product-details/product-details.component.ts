import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { WishlistService } from '../../core/services/wishlist.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ProductCardComponent,
    LoadingSpinnerComponent
  ],
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit, OnDestroy {
  product: Product | null = null;
  similarProducts: Product[] = [];
  
  isLoading = true;
  isSimilarLoading = true;
  selectedImage = '';
  quantity = 1;
  isInWishlist = false;
  addedToCartMessage = false;

  private routeSub!: Subscription;
  private wishlistSub!: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService
  ) {}

  ngOnInit(): void {
    // Watch path params for ID changes (so re-routing on similar works!)
    this.routeSub = this.route.params.subscribe(params => {
      const id = +params['id'];
      this.loadProductDetails(id);
    });

    // Watch wishlist updates to ensure state is synchronized
    this.wishlistSub = this.wishlistService.wishlist$.subscribe(() => {
      if (this.product) {
        this.isInWishlist = this.wishlistService.isInWishlist(this.product.id);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) this.routeSub.unsubscribe();
    if (this.wishlistSub) this.wishlistSub.unsubscribe();
  }

  loadProductDetails(id: number): void {
    this.isLoading = true;
    this.isSimilarLoading = true;
    this.quantity = 1;
    this.addedToCartMessage = false;

    this.productService.getProductById(id).subscribe({
      next: (prod) => {
        this.product = prod;
        this.selectedImage = prod.thumbnail;
        this.isInWishlist = this.wishlistService.isInWishlist(prod.id);
        this.isLoading = false;
        
        this.loadSimilarProducts(prod.category, prod.id);
      },
      error: (err) => {
        console.error('Failed to load product details', err);
        this.isLoading = false;
        // Redirect to shop if product not found
        this.router.navigate(['/shop']);
      }
    });
  }

  loadSimilarProducts(category: string, currentId: number): void {
    this.productService.getProductsByCategory(category).subscribe({
      next: (res) => {
        // Exclude current product and take 4
        this.similarProducts = res.products
          .filter(p => p.id !== currentId)
          .slice(0, 4);
        this.isSimilarLoading = false;
      },
      error: (err) => {
        console.error('Failed to load similar products', err);
        this.isSimilarLoading = false;
      }
    });
  }

  selectImage(img: string): void {
    this.selectedImage = img;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product, this.quantity);
    
    // Trigger pop alert
    this.addedToCartMessage = true;
    setTimeout(() => this.addedToCartMessage = false, 3500);
  }

  toggleWishlist(): void {
    if (!this.product) return;
    this.wishlistService.toggleWishlist(this.product);
    this.isInWishlist = this.wishlistService.isInWishlist(this.product.id);
  }
}
