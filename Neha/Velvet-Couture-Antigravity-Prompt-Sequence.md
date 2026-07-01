# Velvet Couture — Antigravity Build Prompt Sequence

Feed these prompts to Antigravity **one at a time, in order**. Wait for each step to complete and review the output before sending the next prompt. Attach `Velvet-Couture-Angular-Frontend-Blueprint.md` at Step 1 only — Antigravity will retain context for the rest of the sequence.

---

## Step 0 — Setup & Confirmation

```
I'm attaching a complete frontend blueprint for an Angular 17 project called
Velvet Couture — a luxury thrift/resale marketplace. We are going to build
this in stages, not all at once.

Before writing any code:
1. Read the full blueprint.
2. Show me the complete file/folder structure you intend to create,
   matching Section 4 of the blueprint.
3. Show me the method signatures (name + parameters + return type) for
   every service listed in Section 6 (ProductService, WishlistService,
   CartService, AuthService, OrderService).
4. List any ambiguities or assumptions you need to make before proceeding.

Do not generate component code yet. I will confirm the structure before
we move to implementation.
```

**Review checklist before moving on:**
- File tree matches Section 4 exactly
- Service method names match Section 6
- Any assumptions Antigravity lists make sense to you

---

## Step 1 — Scaffold + Config

```
Structure confirmed. Now generate:

1. The Angular 17 project scaffold (standalone components, no NgModules
   unless required).
2. app.config.ts with HttpClient, Router, and any required providers.
3. app.routes.ts with all routes from Section 5, including the fallback
   redirect to home.
4. Bootstrap 5 and Font Awesome integration (installation steps + import
   locations).
5. Google Fonts setup (Playfair Display / Cormorant Garamond for headings,
   Inter or Poppins for body) in styles.css.
6. Global styles.css: color variables from Section 3, smooth scroll,
   custom scrollbar, section spacing rules, base button/card styles.

Do not build page content yet — just scaffolding, routing, and global styles.
```

---

## Step 2 — Models & Services

```
Now implement, in this order:

1. All TypeScript interfaces in core/models/ (product, cart-item, user, order)
2. ProductService — all methods from Section 6, using the DummyJSON
   endpoints listed. Include the brand fallback logic from Section 13
   ("Velvet Curated" when brand is missing).
3. CartService — full localStorage persistence under key velvet_cart
4. WishlistService — full localStorage persistence under key velvet_wishlist
5. AuthService — mock login/signup/logout, localStorage under velvet_user
6. OrderService — mock order placement, localStorage under velvet_orders

After each service, show me the code before moving to the next one.
```

---

## Step 3 — Shared Components

```
Now build the shared components in shared/components/:

1. navbar — sticky, glassmorphism, active route highlighting, live
   wishlist/cart counts, mobile hamburger menu
2. footer — dark luxury styling per Section 7
3. product-card — reusable card per Section 7 (wishlist, add to cart,
   view details buttons + hover effects)
4. loading-spinner — gold-themed
5. empty-state — reusable with icon/title/message/CTA slot pattern
6. section-header — eyebrow text + heading + description

Wire navbar and footer into app.component.ts so they persist across all
routes. Show each component's code before moving to the next.
```

---

## Step 4 — Home Page

```
Build the Home page (pages/home/) exactly per Section 8.1:
hero, carousel, featured products, shop by category, why choose us,
testimonials, CTA section.

Use ProductService for featured products (8 items, loading skeleton
while fetching). Use the product-card component. Apply the animations
listed in Section 9 that are relevant to this page (fade-up, floating,
carousel fade, card hover lift).
```

---

## Step 5 — Shop + Product Details Pages

```
Build these two pages next:

1. Shop page (pages/shop/) per Section 8.2 — filters, sort, pagination/
   lazy loading, responsive grid, all three states (loading/empty/error)
2. Product Details page (pages/product-details/) per Section 8.3 —
   split-screen layout, specifications block, similar products section

Use ProductService for both. Confirm both pages work end-to-end with
real DummyJSON data before moving on.
```

---

## Step 6 — Cart, Wishlist, Checkout

```
Build these three pages, wired to the services from Step 2:

1. Cart page (pages/cart/) per Section 8.8
2. Wishlist page (pages/wishlist/) per Section 8.7
3. Checkout page (pages/checkout/) per Section 8.9 — Reactive Forms,
   validation rules as specified, mock order placement on submit that
   clears the cart and navigates to Order History

Confirm the full flow works: add to cart → view cart → checkout →
order appears in localStorage under velvet_orders.
```

---

## Step 7 — Auth, Profile, Orders

```
Build these three pages:

1. Login/Sign Up page (pages/login-signup/) per Section 8.14
2. User Profile page (pages/user-profile/) per Section 8.10
3. Order History page (pages/order-history/) per Section 8.11 —
   including the tracking timeline

Confirm mock login persists across a page refresh (localStorage under
velvet_user) and that profile/orders reflect that state.
```

---

## Step 8 — Remaining Content Pages

```
Build the remaining pages:

1. Brands page (pages/brands/) per Section 8.4
2. Sell an Item page (pages/sell-item/) per Section 8.5 — Reactive Forms
3. Authentication Info page (pages/authentication-info/) per Section 8.6
4. About Us page (pages/about/) per Section 8.12
5. Contact Us page (pages/contact/) per Section 8.13 — Reactive Forms
```

---

## Step 9 — Polish Pass

```
Do a full polish pass across the project:

1. Verify every animation listed in Section 9 is implemented somewhere
   appropriate.
2. Verify responsiveness at all three breakpoints in Section 10 —
   test navbar collapse, grid reflow, form stacking, offcanvas filters.
3. Verify all UX requirements from Section 14 (toasts, disabled states,
   loading/empty/error states, alt text, accessible labels).
4. Run through the Section 15 acceptance criteria checklist item by item
   and confirm each one.
5. Check for console errors and broken routes.

Report back with a pass/fail against the Section 15 checklist.
```

---

## Notes on using this sequence

- **Don't skip the review checklist at Step 0.** Catching a wrong service signature or missing route before any component code exists saves far more rework than catching it later.
- If Antigravity drifts from the blueprint at any step, point it back at the specific section number rather than re-explaining — e.g. *"This doesn't match Section 6 — ProductService.getSimilarProducts should take (category, currentProductId), not just category."*
- Steps 4–8 can be reordered or run in parallel chats if Antigravity supports it, since they don't depend on each other — only Steps 0–3 are strictly sequential.
- Consider handling the two caveats from earlier (non-fashion DummyJSON categories, Bootstrap default-look override) as a small addendum during Step 2 (ProductService) and Step 1 (global styles) respectively.
