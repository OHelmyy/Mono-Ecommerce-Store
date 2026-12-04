# MONO — Creative E-commerce Store
## Full Project Plan & Implementation Roadmap

> **Project type:** Frontend portfolio project  
> **Brand concept:** MONO — a modern fashion and lifestyle store  
> **Stack:** React, TypeScript, Vite, Tailwind CSS, Redux Toolkit, RTK Query  
> **Data source:** DummyJSON Products API  
> **Persistence:** Browser LocalStorage  
> **Backend/payment:** Not included; checkout is a clearly labeled demo flow

---

# 1. Project vision

Build a polished, responsive, editorial-style e-commerce storefront for fashion, accessories, and lifestyle products.

The application should feel like a real online store rather than a generic tutorial. Its visual identity should combine:

- Editorial fashion photography and large product imagery.
- Minimalist layouts with expressive typography.
- Warm off-white backgrounds and dark text.
- A vivid lime accent used sparingly.
- Strong spacing and a clear visual hierarchy.
- Subtle, purposeful animations.
- Excellent mobile and desktop experiences.

The main objective is to demonstrate practical frontend engineering skills: reusable components, TypeScript, routing, Redux state management, API integration, forms, validation, persistence, testing, and deployment.

## 1.1 Project goals

By the end, the project should have:

1. A responsive storefront with multiple pages.
2. Product discovery through search, categories, sorting, and pagination.
3. Product details with image gallery and related products.
4. A working cart and wishlist.
5. A demo checkout flow and local order history.
6. Persistent cart and wishlist data after refresh.
7. Loading, error, empty, and success states.
8. Automated tests for important user journeys.
9. A deployed live demo and a professional GitHub README.

## 1.2 Scope boundaries

This is a frontend-only project.

- No real user authentication.
- No real payment processing.
- No real order submission to a server.
- No private customer data should be entered.
- Orders are demo records stored locally.
- The checkout page must clearly explain that payment is simulated.

Do not present the application as a production store with real payments or accounts.

---

# 2. Design direction

## 2.1 Brand

**Name:** MONO  
**Tagline:** Everyday pieces. Distinctive living.  
**Store category:** Fashion, accessories, and lifestyle.

The design should be modern, creative, and editorial—not a standard Bootstrap shop template.

## 2.2 Design system

Suggested initial palette:

| Token | Color | Usage |
|---|---|---|
| Background | `#F4F1EB` | Main page background |
| Surface | `#FFFFFF` | Cards, drawers, forms |
| Primary | `#171717` | Text, buttons, navigation |
| Accent | `#C5E86C` | Highlights, badges, small accents |
| Muted | `#DAD6CF` | Borders, secondary surfaces |
| Secondary text | `#77736D` | Descriptions and metadata |
| Error | `#C84C45` | Validation and error states |
| Success | `#477A50` | Success feedback |

These values are starting tokens. Refine them after reviewing the generated design.

## 2.3 Typography

- Headings: Space Grotesk.
- Body: Inter.
- Use large editorial headings, readable body text, and clear price hierarchy.
- Avoid using too many font weights or sizes.

## 2.4 UI characteristics

- Sticky navigation.
- Slim announcement bar.
- Large hero image and editorial copy.
- Product cards with image hover transitions.
- Restrained corner radii.
- Thin borders and generous whitespace.
- Slide-out cart drawer.
- Custom empty states.
- Clear keyboard focus states.
- Responsive navigation and product grids.

## 2.5 Design references to request from the UI generator

Generate these screens as one consistent design system:

1. Home page — desktop and mobile.
2. Shop / product listing — desktop and mobile.
3. Product details — desktop and mobile.
4. Cart drawer and full cart page.
5. Wishlist page.
6. Checkout page.
7. Order confirmation page.
8. Account / order history page.
9. 404 page.
10. Reusable component and design-system sheet.

Do not implement the generated code blindly. Use the design as a visual specification and recreate it with React components and Tailwind classes.

---

# 3. Technology stack

| Technology | Responsibility |
|---|---|
| React | Component-based UI |
| TypeScript | Static typing |
| Vite | Development server and build |
| Tailwind CSS | Utility-first styling |
| React Router | Client-side routing |
| Redux Toolkit | Global client state |
| React Redux | React bindings for Redux |
| RTK Query | API fetching, caching, loading and error state |
| React Hook Form | Form state and submission |
| Zod | Runtime validation |
| `@hookform/resolvers` | React Hook Form + Zod integration |
| Motion | UI animations |
| Lucide React | Icons |
| Sonner | Toast notifications |
| Vitest | Unit tests |
| React Testing Library | Component tests |
| `user-event` | Realistic interaction testing |
| Playwright | End-to-end tests |
| DummyJSON | Product and category API |

## 3.1 Why Redux Toolkit?

Use **Redux Toolkit**, not legacy Redux patterns.

Redux Toolkit provides:
- `configureStore` for store setup.
- `createSlice` for reducers and actions.
- `createSelector` for derived data when needed.
- Typed hooks for TypeScript.
- Redux DevTools integration.
- RTK Query for API data fetching and caching.

## 3.2 Why RTK Query?

RTK Query is part of Redux Toolkit. It handles server data such as products and categories.

Use RTK Query for:
- Fetching all products.
- Fetching product details.
- Fetching categories.
- Fetching products by category.
- Searching products.
- Caching and reusing API responses.
- Loading and error states.

Do **not** add TanStack Query as well. Avoid maintaining two API caching systems.

## 3.3 Why no Axios initially?

RTK Query's `fetchBaseQuery` is sufficient for DummyJSON. Do not add Axios unless a later requirement genuinely needs it. Fewer dependencies make the project easier to understand and maintain.

---

# 4. Installation and project setup

Use a current Node.js LTS release.

## 4.1 Create the Vite project

```bash
npm create vite@latest mono-store -- --template react-ts
cd mono-store
npm install
```

Start the development server:

```bash
npm run dev
```

Confirm that the default Vite React TypeScript page works before adding dependencies.

## 4.2 Install application dependencies

```bash
npm install react-router @reduxjs/toolkit react-redux
npm install react-hook-form zod @hookform/resolvers
npm install motion lucide-react sonner
```

RTK Query is included in `@reduxjs/toolkit`; no separate RTK Query package is needed.

## 4.3 Install Tailwind CSS

Use the current Tailwind CSS Vite integration:

```bash
npm install tailwindcss @tailwindcss/vite
```

Configure `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

In the main CSS file:

```css
@import "tailwindcss";
```

Follow the current official Tailwind documentation if the setup changes between versions.

## 4.4 Install testing dependencies

```bash
npm install -D vitest jsdom
npm install -D @testing-library/react
npm install -D @testing-library/jest-dom
npm install -D @testing-library/user-event
npm install -D @playwright/test
```

Install Playwright browsers when you reach the end-to-end testing phase:

```bash
npx playwright install
```

## 4.5 Suggested package scripts

Keep the scripts generated by Vite and add test scripts when configuring Vitest and Playwright:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest",
    "test:run": "vitest run",
    "test:e2e": "playwright test"
  }
}
```

Merge these scripts with the existing `package.json`; do not replace unrelated dependencies or scripts.

---

# 5. Application architecture

Organize code by feature. Keep shared UI separate from business features.

```text
mono-store/
├── public/
│   ├── images/
│   └── favicon.svg
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── router.tsx
│   │   └── providers.tsx
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AnnouncementBar.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MainLayout.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Container.tsx
│   │   │   ├── Loader.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   ├── ErrorState.tsx
│   │   │   └── PageHeading.tsx
│   │   └── products/
│   │       ├── ProductCard.tsx
│   │       ├── ProductGrid.tsx
│   │       └── ProductSkeleton.tsx
│   │
│   ├── features/
│   │   ├── home/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   ├── shop/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   └── pages/
│   │   ├── product-details/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   ├── cart/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   ├── wishlist/
│   │   │   └── pages/
│   │   ├── checkout/
│   │   │   ├── components/
│   │   │   ├── schemas/
│   │   │   └── pages/
│   │   ├── orders/
│   │   │   ├── components/
│   │   │   └── pages/
│   │   └── account/
│   │       └── pages/
│   │
│   ├── store/
│   │   ├── index.ts
│   │   ├── hooks.ts
│   │   ├── cart/
│   │   │   └── cartSlice.ts
│   │   ├── wishlist/
│   │   │   └── wishlistSlice.ts
│   │   ├── orders/
│   │   │   └── ordersSlice.ts
│   │   └── api/
│   │       └── productsApi.ts
│   │
│   ├── services/
│   │   └── (only non-RTK-Query services if needed)
│   │
│   ├── types/
│   │   ├── product.ts
│   │   ├── cart.ts
│   │   └── order.ts
│   │
│   ├── hooks/
│   ├── lib/
│   ├── utils/
│   ├── styles/
│   ├── test/
│   └── main.tsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

Do not create empty files for every folder immediately. Create folders and files when the relevant phase begins.

---

# 6. Data model and TypeScript types

Define shared types before implementing features.

## 6.1 Product type

DummyJSON products include additional fields. Start with the fields the UI actually needs and extend the type when necessary.

```ts
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
```

## 6.2 Cart types

```ts
import type { Product } from "./product";

export interface CartItem {
  product: Product;
  quantity: number;
}
```

## 6.3 Order types

```ts
export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: ShippingAddress;
  paymentMethod: "cash-on-delivery" | "demo-card";
  createdAt: string;
  status: "confirmed";
}
```

Use `type` or `interface` consistently. Avoid `any`; use `unknown` when a value is genuinely not yet known and narrow it safely.

---

# 7. Redux architecture

## 7.1 State ownership

Keep server state and client state separate.

| Data | Owner |
|---|---|
| Product list | RTK Query |
| Product details | RTK Query |
| Categories | RTK Query |
| Search results | RTK Query |
| Cart items | Redux slice |
| Wishlist IDs/items | Redux slice |
| Completed demo orders | Redux slice |
| Open/closed mobile menu | Local React state |
| Open/closed cart drawer | Local React state |
| Form field values | React Hook Form |

Do not copy API product lists into a Redux slice. RTK Query already owns and caches them.

## 7.2 Store setup

Create `src/store/index.ts`:

```ts
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cart/cartSlice";
import wishlistReducer from "./wishlist/wishlistSlice";
import ordersReducer from "./orders/ordersSlice";
import { productsApi } from "./api/productsApi";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    orders: ordersReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
```

## 7.3 Typed hooks

Create `src/store/hooks.ts`:

```ts
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./index";

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
```

Use these hooks in components instead of untyped `useDispatch` and `useSelector`.

## 7.4 Cart slice requirements

Create `cartSlice.ts` with actions for:

- `addToCart(product)`
- `removeFromCart(productId)`
- `increaseQuantity(productId)`
- `decreaseQuantity(productId)`
- `setQuantity({ productId, quantity })`
- `clearCart()`

Rules:

1. Adding an existing product increments its quantity.
2. New products start at quantity 1.
3. Quantity cannot go below 1.
4. Quantity cannot exceed product stock.
5. Removing a product removes the complete line item.
6. Clearing the cart removes all items.

Use selectors for:
- Cart items.
- Total number of units.
- Subtotal.
- Whether the cart is empty.

Do not store derived totals separately if they can be calculated from cart items.

## 7.5 Wishlist slice requirements

Create `wishlistSlice.ts` with:

- `addToWishlist(product)`
- `removeFromWishlist(productId)`
- `toggleWishlist(product)`
- `clearWishlist()`

Rules:
- Do not allow duplicates.
- Persist the wishlist.
- Support moving a wishlist item into the cart.
- Provide selectors for wishlist items and count.

## 7.6 Orders slice requirements

Create `ordersSlice.ts` with:

- `addOrder(order)`
- `clearOrders()` (optional demo/reset action)

Completed demo orders should be retained after a refresh.

## 7.7 Persistence

Persist only the necessary client state:

- Cart.
- Wishlist.
- Completed demo orders.

Do not persist RTK Query cache by default. It can be fetched again.

Choose one persistence approach:
- A small, typed custom LocalStorage persistence layer; or
- `redux-persist`, configured to persist only the required reducers.

For this project, a small custom persistence layer is a useful learning exercise. It must:
- Parse LocalStorage safely.
- Handle missing or malformed JSON.
- Avoid crashing if storage is unavailable.
- Initialize the store with valid persisted state.
- Save changes without persisting API cache.

Test refresh behavior for cart and wishlist.

---

# 8. API integration with RTK Query

API base URL:

```text
https://dummyjson.com
```

Useful endpoints:

```text
GET /products
GET /products/categories
GET /products/category/{category}
GET /products/search?q={query}
GET /products/{id}
GET /products/category/{category}?limit=12&skip=0
```

## 8.1 Products API service

Create `src/store/api/productsApi.ts`.

Use `createApi` and `fetchBaseQuery`.

Define endpoints for:
- `getProducts`
- `getProductById`
- `getCategories`
- `getProductsByCategory`
- `searchProducts`

Use typed query parameters for pagination and search.

## 8.2 API requirements

- Display skeletons while loading.
- Display a useful error state when a request fails.
- Display an empty state when no products match.
- Avoid unnecessary duplicate requests.
- Use RTK Query caching.
- Keep API response types in the `types` folder.
- Use URL query parameters for shareable shop filters.

Do not make components responsible for manually managing fetch lifecycle state.

---

# 9. Pages and routing

Use React Router.

| Route | Page |
|---|---|
| `/` | Home |
| `/shop` | All products |
| `/shop/:category` | Products in a category |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/wishlist` | Wishlist |
| `/checkout` | Checkout |
| `/order-success/:id` | Order confirmation |
| `/account` | Demo account |
| `/account/orders` | Order history |
| `*` | 404 page |

Use a shared `MainLayout` for the announcement bar, navbar, footer, and page content.

Shop filters should be represented in the URL when appropriate:

```text
/shop?category=beauty&sort=price-asc&page=2
```

Refreshing or sharing this URL should preserve the filter state.

---

# 10. Feature requirements

## 10.1 Home page

Sections:
- Announcement bar.
- Main navigation.
- Hero with editorial image and call to action.
- Featured categories.
- New arrivals.
- Best sellers or popular products.
- Editorial promotional banner.
- Newsletter subscription UI.
- Footer.

Requirements:
- Responsive hero layout.
- Real product cards from the API where appropriate.
- Clear links to the shop.
- Newsletter is a frontend demo only; do not imply emails are actually subscribed.

## 10.2 Shop page

Features:
- Product grid.
- Search.
- Category filters.
- Price range filter.
- Sorting by price, rating, and title.
- Pagination or load more.
- Product count.
- Responsive filter drawer on mobile.
- Empty state when no products match.

Use URL search parameters for shareable filters.

## 10.3 Product details page

Features:
- Image gallery.
- Product title.
- Brand/category.
- Price and discount.
- Rating.
- Description.
- Stock availability.
- Quantity selector.
- Add to cart.
- Add/remove wishlist.
- Related products.

Requirements:
- Handle invalid product IDs.
- Prevent quantity exceeding stock.
- Show success feedback after adding to cart.
- Keep image gallery usable on mobile.

## 10.4 Product card

Each card should show:
- Product image.
- Product title.
- Category or brand.
- Price.
- Original price when discounted.
- Discount label.
- Rating.
- Wishlist action.
- Quick-add action.

Interactions:
- Image/title opens product details.
- Heart toggles wishlist.
- Quick-add adds one item to cart.
- Cart count updates.
- Toast confirms the action.
- Hover behavior must not be required to use the card on touch devices.

## 10.5 Cart page and cart drawer

Features:
- List cart items.
- Change quantity.
- Remove item.
- Clear cart.
- Subtotal.
- Shipping estimate.
- Final total.
- Continue shopping.
- Proceed to checkout.

Business rules:
- Existing product additions increase quantity.
- Quantity is at least 1.
- Quantity does not exceed available stock.
- Empty cart has a designed empty state.
- All totals are calculated from the current cart state.

Use reusable calculation functions/selectors rather than duplicating formulas in components.

Example:

```ts
export const calculateSubtotal = (items: CartItem[]): number =>
  items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
```

Decide and document a simple demo shipping rule, such as free shipping above a chosen subtotal and a fixed fee otherwise. Clearly label it as demo store policy.

## 10.6 Wishlist page

Features:
- Display saved products.
- Remove favorites.
- Move product to cart.
- Prevent duplicates.
- Persist after refresh.
- Custom empty state.

## 10.7 Checkout page

Use React Hook Form and Zod.

Fields:
- Full name.
- Email.
- Phone.
- Address.
- City.
- Postal code.
- Payment method.

Payment methods:
- Cash on delivery (simulated).
- Demo card (no real card details or transaction).

Requirements:
- Validate all required fields.
- Display clear field-level errors.
- Show order summary.
- Prevent checkout with an empty cart.
- Create a demo order after valid submission.
- Save the order locally.
- Clear the cart after successful order creation.
- Navigate to the order confirmation page.

Do not collect or store real payment card numbers.

## 10.8 Order confirmation and history

Confirmation page:
- Show generated order ID.
- Show order summary.
- Show shipping details.
- Show demo payment method.
- Link to order history and continue shopping.

Order history:
- List locally stored demo orders.
- Show date, ID, total, and status.
- Provide a simple order details view if time permits.
- Show a useful empty state.

## 10.9 Account page

This is a demo profile, not authentication.

- Use clearly labeled sample profile information.
- Link to order history.
- Do not imply the user has signed into a real account.

---

# 11. Motion and interaction guidelines

Use Motion for purposeful transitions only.

Suggested animations:
- Hero text entrance.
- Product card image transition.
- Cart drawer slide-in.
- Modal fade/scale.
- Small button feedback.
- Toast appearance.
- Page transitions only if they remain fast and unobtrusive.

Requirements:
- Respect `prefers-reduced-motion`.
- Avoid excessive animation.
- Do not animate every element.
- Ensure animations do not block interactions.

Use Sonner for:
- Added to cart.
- Added/removed from wishlist.
- Product removed.
- Order created.
- Relevant error feedback.

Use Lucide React for consistent icons.

---

# 12. Responsive and accessibility requirements

## Responsive breakpoints

Plan and test at:
- Mobile: 320–639px.
- Tablet: 640–1023px.
- Desktop: 1024px and above.

Requirements:
- Mobile navigation.
- Mobile filter drawer.
- Product grid adapts to available width.
- Cart drawer/page works on small screens.
- Checkout forms remain readable.
- No horizontal overflow.

## Accessibility

- Use semantic HTML.
- Use buttons for actions and links for navigation.
- Provide labels for form fields.
- Provide meaningful image alt text.
- Provide visible keyboard focus.
- Ensure sufficient color contrast.
- Make dialogs/drawers keyboard accessible.
- Support Escape to close overlays where appropriate.
- Do not communicate status through color alone.

---

# 13. Development phases and acceptance criteria

Work one phase at a time. Do not ask an AI coding agent to implement the entire project in one pass.

## Phase 1 — Project initialization

Tasks:
1. Create the Vite React TypeScript project.
2. Install dependencies.
3. Configure Tailwind CSS.
4. Configure React Router.
5. Configure Redux Toolkit and React Redux.
6. Create the Redux store and typed hooks.
7. Add RTK Query reducer and middleware.
8. Add application providers.
9. Create the initial folder structure.
10. Confirm lint and production build work.

Acceptance criteria:
- Development server runs.
- Tailwind styles render.
- Redux DevTools can inspect the store.
- Router renders a test route.
- TypeScript build passes.
- No unnecessary dependencies are installed.

Suggested commit:

```text
chore: initialize React TypeScript application
```

## Phase 2 — Design system and shared layout

Tasks:
1. Finalize design from the UI generator.
2. Define color and typography tokens.
3. Configure fonts.
4. Create shared Button and Container components.
5. Build announcement bar.
6. Build responsive navbar.
7. Build footer.
8. Build MainLayout.
9. Build mobile navigation.
10. Check desktop and mobile layouts.

Acceptance criteria:
- Shared layout appears on all relevant routes.
- Navigation works.
- Components have consistent styling.
- Layout has no horizontal overflow.

Suggested commit:

```text
feat: build responsive store layout and design system
```

## Phase 3 — Homepage

Tasks:
1. Build hero section.
2. Build featured category section.
3. Build new arrivals section.
4. Build promotional/editorial banner.
5. Build newsletter UI.
6. Connect featured product data to RTK Query.
7. Add loading and error states.
8. Polish responsive behavior.

Acceptance criteria:
- Home page matches the approved design.
- Product sections use API data.
- Links navigate correctly.
- Loading and error states work.

Suggested commit:

```text
feat: build editorial storefront homepage
```

## Phase 4 — API and product browsing

Tasks:
1. Define product and API response types.
2. Create RTK Query API service.
3. Add product and category endpoints.
4. Build ProductCard.
5. Build ProductGrid.
6. Build ProductSkeleton.
7. Build ShopPage.
8. Implement category filters.
9. Implement search.
10. Implement sorting.
11. Implement pagination.
12. Synchronize filters with URL parameters.

Acceptance criteria:
- Products load from DummyJSON.
- Search and filters work.
- Sorting works.
- Pagination works.
- Loading, error, and empty states work.
- URL filters survive refresh.

Suggested commit:

```text
feat: integrate product API and build shop experience
```

## Phase 5 — Product details

Tasks:
1. Create product details route.
2. Fetch product by ID.
3. Build image gallery.
4. Display product information.
5. Add quantity selector.
6. Add related products.
7. Add add-to-cart action.
8. Add wishlist action.
9. Handle invalid IDs and API errors.

Acceptance criteria:
- Product details load from the API.
- Quantity respects stock.
- Cart and wishlist actions work.
- Mobile layout works.

Suggested commit:

```text
feat: implement product details and purchase actions
```

## Phase 6 — Redux cart, wishlist, and persistence

Tasks:
1. Create cart slice.
2. Create cart selectors.
3. Create wishlist slice.
4. Create wishlist selectors.
5. Implement LocalStorage persistence.
6. Build cart drawer.
7. Build full cart page.
8. Build wishlist page.
9. Add toast feedback.
10. Test all cart and wishlist edge cases.

Acceptance criteria:
- Cart supports all required operations.
- Wishlist supports all required operations.
- No duplicate cart lines or wishlist entries.
- Quantity respects stock.
- Cart and wishlist survive refresh.
- Derived totals are accurate.

Suggested commit:

```text
feat: add Redux cart wishlist and persistence
```

## Phase 7 — Checkout and orders

Tasks:
1. Define order types.
2. Create orders slice.
3. Create checkout Zod schema.
4. Build checkout form.
5. Add field validation.
6. Build order summary.
7. Implement demo shipping calculation.
8. Implement simulated payment selection.
9. Create demo order.
10. Persist order history.
11. Clear cart after successful order.
12. Build confirmation page.
13. Build order history page.

Acceptance criteria:
- Invalid checkout data is rejected.
- Valid checkout creates an order.
- No real payment data is collected.
- Cart clears after order creation.
- Order history survives refresh.
- Confirmation page shows the correct order.

Suggested commit:

```text
feat: implement demo checkout and order history
```

## Phase 8 — Polish, testing, and deployment

Tasks:
1. Add Motion animations.
2. Add final loading and error states.
3. Add 404 page.
4. Review responsive behavior.
5. Review accessibility.
6. Add unit tests for calculation utilities and Redux reducers.
7. Add component tests for cart and product interactions.
8. Add Playwright tests for the main shopping flow.
9. Fix console errors and warnings.
10. Run production build.
11. Deploy to Vercel.
12. Write README.
13. Add screenshots and live demo link.

Acceptance criteria:
- Production build passes.
- Important shopping flows pass tests.
- No broken routes.
- Mobile and desktop layouts work.
- README includes setup and project details.
- Live demo is accessible.

Suggested commit:

```text
test: verify shopping flows and polish application
docs: document project and deployment
```

---

# 14. Testing plan

## Unit tests

Test:
- Cart subtotal calculation.
- Shipping calculation.
- Discount display/calculation where implemented.
- Cart reducer actions.
- Wishlist reducer actions.
- Quantity and stock rules.

## Component tests

Test:
- Product card renders product information.
- Add-to-cart button works.
- Wishlist button works.
- Quantity selector works.
- Checkout validation displays errors.
- Empty cart state appears.

## End-to-end tests

Test these user journeys:

1. Open the store and browse products.
2. Search for a product.
3. Filter products by category.
4. Open a product details page.
5. Add a product to the cart.
6. Increase and decrease quantity.
7. Refresh and verify cart persistence.
8. Add and remove a wishlist item.
9. Submit invalid checkout information.
10. Complete a demo order.
11. Verify the order confirmation.
12. Open order history and verify the order.

---

# 15. GitHub and documentation

Repository name:

```text
mono-ecommerce-store
```

Suggested repository description:

> A modern, responsive fashion and lifestyle e-commerce frontend built with React, TypeScript, Tailwind CSS, Redux Toolkit, and RTK Query.

Suggested GitHub topics:

```text
react
typescript
tailwindcss
redux-toolkit
rtk-query
ecommerce
vite
frontend
responsive-design
```

## README sections

1. Project overview.
2. Screenshots.
3. Live demo.
4. Features.
5. Tech stack.
6. Architecture and state management.
7. Folder structure.
8. Installation.
9. Environment variables, if any.
10. Testing instructions.
11. Known limitations.
12. Future improvements.

## Suggested README learning outcomes

- Building reusable React components.
- TypeScript interfaces and type-safe props.
- Redux Toolkit slices and selectors.
- RTK Query data fetching and caching.
- React Router and URL search parameters.
- Responsive design with Tailwind CSS.
- Form validation using React Hook Form and Zod.
- LocalStorage persistence.
- Unit, component, and end-to-end testing.
- Git workflow and deployment.

---

# 16. Important implementation rules for an AI coding agent

If using an AI coding agent, paste these rules into its project instructions:

1. Work only on the current phase.
2. Inspect the existing project before editing files.
3. Do not overwrite working files without explaining why.
4. Do not implement future phases prematurely.
5. Use React functional components and hooks.
6. Use TypeScript throughout; avoid `any`.
7. Use Redux Toolkit for shared client state.
8. Use RTK Query for server/API state.
9. Do not add TanStack Query or Axios without a clear reason.
10. Keep API logic outside presentation components.
11. Keep components focused and reusable.
12. Use selectors for derived Redux values.
13. Keep LocalStorage persistence limited to cart, wishlist, and orders.
14. Validate forms with Zod.
15. Follow the approved UI design rather than inventing a different design.
16. Use semantic HTML and accessible controls.
17. Handle loading, error, and empty states.
18. Do not use fake buttons or nonfunctional interactions.
19. Do not claim real authentication or payment functionality.
20. After each phase, run lint, tests where applicable, and production build.
21. Report changed files, implementation decisions, commands run, and any remaining issues.
22. Stop and wait for approval before moving to the next phase.

---

# 17. Final project checklist

- [ ] Project initialized with Vite and TypeScript.
- [ ] Tailwind configured.
- [ ] Redux Toolkit store configured.
- [ ] RTK Query configured.
- [ ] Design system finalized.
- [ ] Responsive shared layout completed.
- [ ] Homepage completed.
- [ ] Product API integrated.
- [ ] Shop search, filters, and sorting completed.
- [ ] Product details completed.
- [ ] Cart completed.
- [ ] Wishlist completed.
- [ ] LocalStorage persistence completed.
- [ ] Checkout validation completed.
- [ ] Demo order flow completed.
- [ ] Order history completed.
- [ ] Loading/error/empty states completed.
- [ ] Responsive and accessibility review completed.
- [ ] Tests completed.
- [ ] Production build passes.
- [ ] Vercel deployment completed.
- [ ] README and screenshots completed.

---

# 18. Recommended official documentation

- React: https://react.dev/
- TypeScript: https://www.typescriptlang.org/docs/
- Vite: https://vite.dev/guide/
- Tailwind CSS: https://tailwindcss.com/docs/installation/using-vite
- Redux Toolkit: https://redux-toolkit.js.org/
- Redux with TypeScript: https://redux.js.org/usage/usage-with-typescript
- RTK Query: https://redux-toolkit.js.org/rtk-query/overview
- React Router: https://reactrouter.com/
- React Hook Form: https://react-hook-form.com/
- Zod: https://zod.dev/
- Motion: https://motion.dev/
- DummyJSON: https://dummyjson.com/docs/products
- Vitest: https://vitest.dev/
- React Testing Library: https://testing-library.com/docs/react-testing-library/intro/
- Playwright: https://playwright.dev/docs/intro

---

# 19. Recommended build order

Do not try to finish everything at once.

The recommended order is:

**Setup → Design system → Layout → Homepage → API → Shop → Product details → Redux cart → Wishlist → Checkout → Orders → Tests → Deployment.**

The project is complete when the main shopping journey works reliably, the design is consistent across screen sizes, and the repository clearly explains the technical decisions.
