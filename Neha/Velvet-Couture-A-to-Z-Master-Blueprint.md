# Velvet Couture — A to Z Master Blueprint
### Angular 17 Luxury Thrift & Resale Marketplace — Complete Build Guide

**Document type:** Single-source master specification
**Target builder:** Antigravity AI
**Scope:** Frontend only — no backend implementation
**Data source:** Fake API only — [https://dummyjson.com/products](https://dummyjson.com/products)

> This is the complete, self-contained reference for building Velvet Couture end to end — specification, build sequence, known data caveats, QA checklist, and handoff notes all in one place. Nothing outside this document should be needed.

---

## Table of Contents

**A.** Project Overview
**B.** Tech Stack
**C.** Visual Identity
**D.** Project Structure
**E.** Routing
**F.** Core Services
**G.** Shared Components
**H.** Pages (A–N sub-sections, one per page)
**I.** Animations
**J.** Responsiveness
**K.** Bootstrap Usage
**L.** Font Awesome Usage
**M.** Data Handling & Known API Caveats
**N.** UX Requirements
**O.** Acceptance Criteria
**P.** Build Sequence (staged prompts for Antigravity)
**Q.** QA & Polish Pass
**R.** Deliverable Summary

---

## A. Project Overview

Design and build a complete Angular 17 frontend for **Velvet Couture**, a premium luxury thrift and resale marketplace.

The site should feel like a high-end luxury resale platform, combining:

- Luxury fashion marketplace aesthetics
- Premium dark UI with black, charcoal, ivory, white, and gold palette
- Glassmorphism cards
- Elegant product presentation
- Smooth animations and responsive layouts
- Modern shopping experience
- Reusable Angular architecture
- Fake API integration using DummyJSON products

No backend should be created. Authentication, cart, wishlist, checkout, profile, and orders are all frontend-only, using Angular services and `localStorage`.

**Brand personality:** Elegant · Premium · Sustainable · Minimal · Fashion-forward · Trustworthy · Luxurious

---

## B. Tech Stack

- Angular 17, TypeScript
- Angular Standalone Components (preferred over NgModules)
- Angular Router, Angular HttpClient, Reactive Forms
- Bootstrap 5, Font Awesome
- CSS animations (no heavy animation libraries unless necessary)
- `localStorage` for cart, wishlist, mock user, and order data
- Google Fonts: Playfair Display or Cormorant Garamond (headings), Inter/Poppins/Lato (body)

---

## C. Visual Identity

### Color Palette

| Token | Hex / Value |
|---|---|
| Primary black | `#050505` |
| Charcoal | `#111111` |
| Soft black | `#181818` |
| Gold | `#D4AF37` |
| Champagne gold | `#F4D27A` |
| Ivory | `#F8F4EA` |
| Muted gray | `#9CA3AF` |
| Glass background | `rgba(255, 255, 255, 0.06)` |
| Glass border | `rgba(255, 255, 255, 0.14)` |

### Design Style
Dark premium interface · gold gradient buttons · soft glassmorphism panels · rounded corners (20–28px on cards) · subtle borders · luxury shadows · large editorial typography · smooth transitions · product-focused layout.

### Global Styling Rules
- Smooth scroll, custom scrollbar
- Section spacing: 80px desktop, 48px mobile
- Buttons: pill or rounded premium shape
- Consistent hover animations throughout

---

## D. Project Structure

```
src/
  app/
    core/
      services/
        product.service.ts
        cart.service.ts
        wishlist.service.ts
        auth.service.ts
        order.service.ts
      models/
        product.model.ts
        cart-item.model.ts
        user.model.ts
        order.model.ts
    shared/
      components/
        navbar/
        footer/
        product-card/
        loading-spinner/
        empty-state/
        section-header/
      pipes/
      directives/
    pages/
      home/
      shop/
      product-details/
      brands/
      sell-item/
      authentication-info/
      wishlist/
      cart/
      checkout/
      user-profile/
      order-history/
      about/
      contact/
      login-signup/
    app.component.ts
    app.routes.ts
    app.config.ts
  assets/
    images/
    icons/
    videos/
  styles.css
```

---

## E. Routing

| Path | Page |
|---|---|
| `/` | Home |
| `/shop` | Shop |
| `/product/:id` | Product Details |
| `/brands` | Brands |
| `/sell-item` | Sell an Item |
| `/authentication` | Authentication Info |
| `/wishlist` | Wishlist |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/profile` | User Profile |
| `/orders` | Order History |
| `/about` | About Us |
| `/contact` | Contact Us |
| `/login` | Login / Sign Up |

Fallback route redirects to Home. Active route gets gold styling in navbar. Include smooth page transition animations.

---

## F. Core Services

### ProductService
`HttpClient`-based.

**Methods:** `getProducts()` · `getProductById(id)` · `getCategories()` · `searchProducts(query)` · `getProductsByCategory(category)` · `getSimilarProducts(category, currentProductId)`

**Endpoints:**
- `https://dummyjson.com/products`
- `https://dummyjson.com/products/{id}`
- `https://dummyjson.com/products/search?q=`
- `https://dummyjson.com/products/category/{category}`

Map API fields (`title`, `brand`, `category`, `description`, `price`, `rating`, `stock`, `thumbnail`, `images`) into the luxury resale presentation. See Section M for category filtering guidance.

### WishlistService (frontend-only)
Add · remove · toggle · exists-check · count · persist to `localStorage` (`velvet_wishlist`).

### CartService (frontend-only)
Add · remove · increase/decrease quantity · clear · count · subtotal · shipping estimate · total · persist to `localStorage` (`velvet_cart`).

### AuthService (mock, frontend-only)
Mock login · mock signup · mock logout · store user in `localStorage` (`velvet_user`) · expose logged-in state.

### OrderService (frontend-only)
Place mock order from cart · save order history to `localStorage` (`velvet_orders`) · generate order ID · store date/status/items/total · return previous orders.

---

## G. Shared Components

### Navbar
Sticky, glassmorphism, blur background. Logo + Home/Shop/Brands/Sell an Item/About Us/Contact Us + wishlist icon with count + cart icon with count + user profile/login + mobile hamburger. Gold active link, animated underline hover, smooth scroll transition, premium shadow. Counts update dynamically; mobile nav closes after link click.

### Footer
Brand description, social icons, quick links, customer care links, contact details, newsletter input, copyright. Dark luxury styling, gold accents, gradient divider, responsive columns.

### Product Card
Reusable across Home, Shop, Wishlist, Similar Products, Brands. Input: `product`. Buttons: Wishlist / Add to Cart / View Details. Displays image, title, brand, category, price, rating stars, stock/authenticity badge. Effects: hover lift, image zoom, glowing border, soft shadow, wishlist heart animation, button glow.

### Loading Spinner
Premium gold spinner with text.

### Empty State
Reusable for empty cart, empty wishlist, no products found, no orders — icon/illustration, title, message, CTA button.

### Section Header
Eyebrow text + main heading + short description.

---

## H. Pages

### H1. Home
Hero (full viewport, gradient overlay, "Curated Luxury. Reimagined." heading, "Shop Now"/"Sell Your Item" CTAs, floating decorative elements, fade-up animation) → Bootstrap fade carousel (Luxury Bags, Designer Watches, Sneakers, Luxury Clothing, Accessories) → Featured Products (8 items via API, skeleton loading, "View All Products") → Shop by Category (Bags, Shoes, Watches, Clothing, Jewelry, Accessories with hover overlays) → Why Choose Us (6 trust cards with FA icons) → Testimonials (3–4 glass cards) → CTA banner ("Give timeless fashion a second life.") → Footer.

### H2. Shop
Header banner → sidebar filters (desktop) / offcanvas (mobile) → product grid. Search bar, category/brand/price/rating filters, sort dropdown (Featured, Price ↑↓, Rating, Name A–Z), pagination or lazy loading, reset filters, product count. Grid: 4 cols desktop / 2 tablet / 1 mobile. Loading/empty/error states.

### H3. Product Details
Split-screen: left = large image + thumbnail gallery + hover zoom; right = title, brand, category, price, rating, stock, description, specifications (Brand, Category, Condition, Authenticity: Verified, Stock, Shipping, 7-day Returns), quantity selector, wishlist/add-to-cart/buy-now buttons. Similar Products: 4 cards from same category, excluding current item.

### H4. Brands
Hero banner → luxury brand grid (Chanel, Gucci, Louis Vuitton, Prada, Dior, Rolex, Cartier, Balenciaga, Versace, Hermès, Burberry, Fendi) → featured collections → featured products by brand. Each brand card: logo placeholder, name, description, collection count, hover animation, "Explore Collection" button.

### H5. Sell an Item
Reactive Forms. Fields: image upload placeholder, product name, brand, category, condition selector, description, expected price, authentication checkbox, seller name/email/phone, submit. Validation: required fields, valid email, positive price, required checkbox. Glassmorphism form card, gold borders, drag-and-drop placeholder, two-column desktop / single-column mobile. On submit: success modal, no backend call.

### H6. Authentication Info
Explains the verification process (not login). Hero → timeline (Seller Submission → Expert Review → Brand Verification → Condition Grading → Secure Listing Approval) → checklist (serial number, material, stitching, hardware, brand stamp, packaging). Animated vertical timeline.

### H7. Wishlist
Saved products grid, remove from wishlist, move to cart, empty state (heart icon + CTA to shop), responsive grid.

### H8. Cart
Item list (image, name, brand, price, quantity controls, remove) + sticky order summary (subtotal, shipping estimate, total) + checkout button + empty state. Split layout desktop, glassmorphism panels, gold CTA.

### H9. Checkout
Reactive Forms. Shipping (name, email, phone, address, city, state, postal code, country), Billing, Payment method (Credit Card / UPI / Cash on Delivery), Payment fields (cardholder name, card number, expiry, CVV), promo code, order summary. Validation on all required/email/phone/card fields. On place order: create mock order via OrderService, clear cart, navigate to Order History, success toast.

### H10. User Profile
Dashboard: profile card, saved addresses, wishlist/cart/order-history shortcuts, account settings, edit profile button. Mock info: name, email, phone, member since, preferred style, saved address. Gold icons, avatar, responsive grid.

### H11. Order History
Order cards from `localStorage`: Order ID, date, status, product images/names, total, reorder button, track order button. Tracking timeline: Order Placed → Authentication Verified → Packed → Shipped → Delivered. Empty state with CTA to shop if no orders.

### H12. About Us
Hero story → company story → mission/vision → sustainability commitment → authentication promise → achievements → animated stats (25K+ Curated Items, 10K+ Happy Customers, 99% Authentication Accuracy, 5K+ Verified Sellers) → luxury CTA. Premium image/text split sections, gold accent lines, animated counters.

### H13. Contact Us
Reactive Forms. Contact form (name, email, subject, message) + company address/phone/email + Google Maps iframe + social icons. Validation: required, valid email, minimum message length. Glassmorphism cards, split layout, gold focus states. On submit: success alert, no backend call.

### H14. Login / Sign Up
Toggle between login/signup with smooth transition. Password visibility toggle, Remember Me, Forgot Password link. Login: email, password, remember me. Sign up: full name, email, password, confirm password. Validation: valid email, password min length 6, confirm-password match, required full name. Centered glassmorphism card, gold toggle buttons, sliding animation, inline error messages. After auth: store mock user, navigate to profile.

---

## I. Animations

fade-in · fade-up · slide-in-left · slide-in-right · floating · button glow · card hover lift · image zoom · navbar underline animation · page transition · skeleton loading pulse · carousel fade · icon pulse on wishlist/cart update.

Use CSS animations; avoid heavy animation libraries unless truly necessary.

---

## J. Responsiveness

**Breakpoints:** Mobile 320–767px · Tablet 768–1024px · Desktop 1025px+

**Rules:** navbar collapses to hamburger · product grids adapt · hero text scales · forms go single-column on mobile · sidebar filters become offcanvas on mobile · product details split layout stacks vertically · footer columns stack cleanly · touch-friendly buttons.

---

## K. Bootstrap Usage

Use Bootstrap 5 for grid system, navbar behavior, carousel, offcanvas filters, forms, and utility classes/responsive layouts — but customize heavily with CSS so it doesn't read as generic Bootstrap. See Section M for a specific note on overriding default component chrome.

---

## L. Font Awesome Usage

Icons for: wishlist heart, cart bag, user, search, filter, stars, shield/authentication, truck/shipping, lock/security, recycle/sustainability, phone, email, location, social media.

---

## M. Data Handling & Known API Caveats

### Storage Keys

| Data | `localStorage` key |
|---|---|
| Cart | `velvet_cart` |
| Wishlist | `velvet_wishlist` |
| User | `velvet_user` |
| Orders | `velvet_orders` |

### Field Mapping
Use `title` as product name. Use `brand` if present, otherwise display **"Velvet Curated"**. Use `category`, `price`, `rating`, `thumbnail`/`images` as-is.

### ⚠️ Known Caveat 1 — Non-fashion categories in DummyJSON
DummyJSON's product catalog includes categories with no plausible fit in a luxury fashion resale context (groceries, furniture, home decor, laptops, etc.). Presenting these as "luxury thrift" items breaks the illusion.

**Instruction to Antigravity:** In `ProductService`, maintain an allow-list (or block-list) of categories to include/exclude when populating Home, Shop, and Brands pages. Suggested allow-list based on DummyJSON's category set: `womens-dresses`, `womens-shoes`, `womens-bags`, `womens-jewellery`, `womens-watches`, `mens-shirts`, `mens-shoes`, `mens-watches`, `sunglasses`, `tops`, `fragrances`. Confirm the live category list via `getCategories()` at build time and adjust the allow-list to match what's actually returned, since DummyJSON's category set can change.

### ⚠️ Known Caveat 2 — Missing `brand` field
Some DummyJSON products return no `brand` value. The "Velvet Curated" fallback (already specified above) must be applied consistently everywhere brand is displayed — product cards, product details, cart, wishlist, order history — not just on one page.

---

## N. UX Requirements

Toast/alert feedback for cart and wishlist actions · disabled states for invalid forms · loading states during API calls · empty states · error states · clear CTAs · accessible form labels · keyboard-friendly navigation · proper alt text on all images.

---

## O. Acceptance Criteria

- [ ] Runs successfully with `npm install` and `ng serve`
- [ ] Uses Angular 17 with routing for all pages
- [ ] Fetches products from DummyJSON
- [ ] Reusable product cards used consistently
- [ ] Working cart and wishlist using `localStorage`
- [ ] Working mock login/signup
- [ ] Working checkout mock flow
- [ ] Order history saved locally
- [ ] Fully responsive across all breakpoints
- [ ] Premium dark luxury styling throughout
- [ ] Animations and hover effects present
- [ ] All requested pages included
- [ ] Clean TypeScript code, services used properly
- [ ] No backend implementation
- [ ] No placeholder/broken routes
- [ ] No console errors
- [ ] No unstyled default Bootstrap look
- [ ] Non-fashion categories filtered per Section M
- [ ] "Velvet Curated" fallback applied consistently per Section M

---

## P. Build Sequence — Staged Prompts for Antigravity

Feed these one at a time, in order. Wait for each step's output before sending the next. Attach this document at Step 0 only.

### Step 0 — Setup & Confirmation
```
I'm attaching a complete A-to-Z frontend blueprint for an Angular 17 project
called Velvet Couture — a luxury thrift/resale marketplace. We are going to
build this in stages, not all at once.

Before writing any code:
1. Read the full blueprint.
2. Show me the complete file/folder structure you intend to create,
   matching Section D.
3. Show me the method signatures (name + parameters + return type) for
   every service listed in Section F.
4. Confirm the category allow-list approach from Section M (Known Caveat 1)
   and show me the list you'll use.
5. List any ambiguities or assumptions you need to make before proceeding.

Do not generate component code yet. I will confirm the structure before
we move to implementation.
```

### Step 1 — Scaffold + Config
```
Structure confirmed. Now generate:
1. The Angular 17 project scaffold (standalone components).
2. app.config.ts with HttpClient, Router, and required providers.
3. app.routes.ts with all routes from Section E, including fallback redirect.
4. Bootstrap 5 and Font Awesome integration (install steps + import locations).
5. Google Fonts setup in styles.css.
6. Global styles.css: color variables from Section C, smooth scroll, custom
   scrollbar, section spacing, base button/card styles, and explicit overrides
   for default Bootstrap navbar/carousel/offcanvas/form chrome so nothing
   reads as stock Bootstrap.

Do not build page content yet.
```

### Step 2 — Models & Services
```
Now implement, in order:
1. TypeScript interfaces in core/models/
2. ProductService — all methods from Section F, with the category
   allow-list from Section M applied, and the "Velvet Curated" brand
   fallback applied at the service level so every consumer gets it for free.
3. CartService, WishlistService, AuthService, OrderService — per Section F,
   with the exact localStorage keys from Section M.

Show me each service's code before moving to the next.
```

### Step 3 — Shared Components
```
Build the shared components from Section G: navbar, footer, product-card,
loading-spinner, empty-state, section-header. Wire navbar and footer into
app.component.ts so they persist across all routes. Show each component's
code before moving to the next.
```

### Step 4 — Home Page
```
Build the Home page (H1) exactly per Section H. Use ProductService for
featured products with loading skeleton. Apply relevant animations from
Section I.
```

### Step 5 — Shop + Product Details
```
Build the Shop page (H2) and Product Details page (H3) per Section H.
Confirm both work end-to-end with real DummyJSON data, including the
category filtering from Section M, before moving on.
```

### Step 6 — Cart, Wishlist, Checkout
```
Build Cart (H8), Wishlist (H7), and Checkout (H9) per Section H, wired to
the Step 2 services. Confirm the full flow: add to cart → view cart →
checkout → order appears in localStorage under velvet_orders.
```

### Step 7 — Auth, Profile, Orders
```
Build Login/Sign Up (H14), User Profile (H10), and Order History (H11)
per Section H. Confirm mock login persists across a page refresh and that
profile/orders reflect that state.
```

### Step 8 — Remaining Content Pages
```
Build Brands (H4), Sell an Item (H5), Authentication Info (H6), About Us
(H12), and Contact Us (H13) per Section H.
```

### Step 9 — QA & Polish Pass
```
Do a full pass across the project:
1. Verify every animation in Section I is implemented somewhere appropriate.
2. Verify responsiveness at all breakpoints in Section J.
3. Verify all UX requirements in Section N.
4. Run through the Section O acceptance criteria checklist item by item.
5. Check for console errors and broken routes.
6. Confirm Section M caveats (category filtering, brand fallback) are
   applied consistently across every page, not just Home/Shop.

Report back with a pass/fail against the Section O checklist.
```

---

## Q. QA & Polish Pass (reference copy)

Use this as your own review checklist when Antigravity reports back at Step 9 — don't just accept a self-reported "pass."

- Spot-check 3–4 pages on mobile width (320px) and tablet width (768px) directly, not just in a resized desktop browser
- Open dev tools console on every page and confirm zero errors/warnings
- Manually trigger empty states: clear cart, clear wishlist, load Order History with no orders
- Manually trigger error state: temporarily break the API URL in ProductService and confirm the error fallback renders
- Confirm every category shown on Shop/Home/Brands is fashion-plausible (Section M caveat)
- Confirm "Velvet Curated" appears wherever `brand` is missing — including cart line items and order history, not just product cards
- Refresh the browser mid-session and confirm cart, wishlist, login state, and orders all survive (localStorage persistence)

---

## R. Deliverable Summary

Antigravity should generate: complete Angular 17 project structure, all components/pages/routes/services, TypeScript models, HTML templates, CSS styles, Bootstrap + Font Awesome integration, fake API integration, responsive UI, luxury theme with animations, and `localStorage`-based cart/wishlist/user/orders.

**Constraint:** Frontend only — no backend functionality.

**Goal:** Premium, polished, modern, portfolio-ready — impressive enough for a college project demonstration and portfolio showcase.
