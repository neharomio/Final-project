import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { WishlistService } from '../../../core/services/wishlist.service';
import { AuthService } from '../../../core/services/auth.service';
import { ThemeService } from '../../../core/services/theme.service';
import { Observable } from 'rxjs';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isScrolled = false;
  cartCount$!: Observable<number>;
  wishlistCount$!: Observable<number>;
  isLoggedIn$!: Observable<boolean>;
  currentUser$!: Observable<User | null>;
  isLightTheme$!: Observable<boolean>;

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService,
    private authService: AuthService,
    private themeService: ThemeService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartCount$ = this.cartService.getCartCount();
    this.wishlistCount$ = this.wishlistService.getWishlistCount();
    this.isLoggedIn$ = this.authService.isLoggedIn();
    this.currentUser$ = this.authService.currentUser$;
    this.isLightTheme$ = this.themeService.isLightTheme$;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 50;
  }

  closeMobileMenu(): void {
    const navbarContent = document.getElementById('navbarContent');
    if (navbarContent && navbarContent.classList.contains('show')) {
      const bootstrap = (window as any).bootstrap;
      if (bootstrap && bootstrap.Collapse) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarContent) || new bootstrap.Collapse(navbarContent);
        bsCollapse.hide();
      } else {
        navbarContent.classList.remove('show');
      }
    }
  }

  logout(): void {
    this.authService.logout();
    this.closeMobileMenu();
    this.router.navigate(['/']);
  }
}
