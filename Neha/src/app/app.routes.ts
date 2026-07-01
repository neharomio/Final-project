import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'shop',
    loadComponent: () => import('./pages/shop/shop.component').then(m => m.ShopComponent)
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-details/product-details.component').then(m => m.ProductDetailsComponent)
  },
  {
    path: 'brands',
    loadComponent: () => import('./pages/brands/brands.component').then(m => m.BrandsComponent)
  },
  {
    path: 'sell-item',
    loadComponent: () => import('./pages/sell-item/sell-item.component').then(m => m.SellItemComponent)
  },
  {
    path: 'authentication',
    loadComponent: () => import('./pages/authentication-info/authentication-info.component').then(m => m.AuthenticationInfoComponent)
  },
  {
    path: 'wishlist',
    loadComponent: () => import('./pages/wishlist/wishlist.component').then(m => m.WishlistComponent)
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart.component').then(m => m.CartComponent)
  },
  {
    path: 'checkout',
    loadComponent: () => import('./pages/checkout/checkout.component').then(m => m.CheckoutComponent)
  },
  {
    path: 'profile',
    loadComponent: () => import('./pages/user-profile/user-profile.component').then(m => m.UserProfileComponent)
  },
  {
    path: 'orders',
    loadComponent: () => import('./pages/order-history/order-history.component').then(m => m.OrderHistoryComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about-us/about-us.component').then(m => m.AboutUsComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact-us/contact-us.component').then(m => m.ContactUsComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login-signup/login-signup.component').then(m => m.LoginSignupComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
