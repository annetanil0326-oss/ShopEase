# ShopEase

A clean, modern, frontend-only e-commerce storefront built for shoppers in India with transparent ₹ pricing, deep green accents, and mobile-first responsive layouts.

## Features

- **Home page**: Editorial hero banner, 3 category showcases (Clothing, Electronics, Home Goods), featured products grid, and store promises strip.
- **Product catalog (`/products`)**: Live search across titles/brands/descriptions, category filter tabs, price range slider, in-stock toggle, sorting (featured, price low/high, top rated, A–Z), URL query sync, loading skeleton transitions, and empty states.
- **Product details (`/products/:slug`)**: Multi-image gallery with thumbnail switcher, ratings, colour/size selectors, quantity stepper, specifications table, wishlist save, delivery assurances, and related products.
- **Shopping cart (`/cart`)**: Live quantity updates, item removal, free-delivery progress bar (₹999 threshold), GST-inclusive summary, and empty state.
- **Wishlist (`/wishlist`)**: Saved items persisted in `localStorage` with one-click move to cart or remove.
- **Demo checkout (`/checkout`)**: Validated Indian delivery address form (10-digit mobile number, state selector, 6-digit pincode) and demo payment via **Cash on Delivery (COD)** or **Simulated UPI**. Card numbers are never collected.
- **Order confirmation (`/order-confirmation`)**: Printable receipt summary with generated order ID (`SE-XXXXXX`), estimated delivery date, address, payment mode, and itemized breakdown.
- **Additional pages**: About, Contact (with form validation), and a 404 Not Found page.
- **Resilient assets & accessibility**: Lazy-loaded images with graceful error fallback, keyboard-friendly navigation, focus states, skip-to-content link, tabular INR numerals, and high-contrast accessible colors.
- **GitHub Pages ready**: Uses `HashRouter` and Vite `base: './'`, with zero backend, database, or API keys required.

## Tech Stack

- React 19 & TypeScript
- Vite 8
- Tailwind CSS v4
- React Router (`HashRouter`)
- Lucide React icons
- Browser `localStorage` for cart, wishlist, and last order receipt

## Local Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd <your-repo-folder>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   ```

5. Preview the production bundle locally:
   ```bash
   npm run preview
   ```

## Deploying to GitHub Pages

1. Push your repository to GitHub (supports `main` or `master`).
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions** (do **not** choose *Deploy from a branch*, or GitHub Pages will serve raw `index.html` and fail to load `/src/main.tsx`).
4. Go to the **Actions** tab, wait for **Deploy to GitHub Pages** to finish (or click **Run workflow** manually), then open your published site URL.

## Folder Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Pages build & deploy workflow
├── public/
│   └── products/               # Local studio SVG product illustrations
├── src/
│   ├── assets/
│   │   └── images/             # Storefront photography copied to dist on build
│   ├── components/
│   │   ├── Breadcrumbs.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Layout.tsx
│   │   ├── ProductCard.tsx
│   │   ├── ProductImage.tsx    # Lazy-loaded image with fallback UI
│   │   ├── ProductSkeleton.tsx
│   │   ├── QuantityStepper.tsx
│   │   ├── RatingStars.tsx
│   │   └── Toast.tsx
│   ├── context/
│   │   └── StoreContext.tsx    # Cart, wishlist, and order state (localStorage)
│   ├── data/
│   │   └── products.ts         # 24 curated sample products in ₹
│   ├── pages/
│   │   ├── AboutPage.tsx
│   │   ├── CartPage.tsx
│   │   ├── CheckoutPage.tsx
│   │   ├── ContactPage.tsx
│   │   ├── HomePage.tsx
│   │   ├── NotFoundPage.tsx
│   │   ├── OrderConfirmationPage.tsx
│   │   ├── ProductDetailPage.tsx
│   │   ├── ProductsPage.tsx
│   │   └── WishlistPage.tsx
│   ├── types/
│   │   └── store.ts
│   ├── utils/
│   │   └── format.ts           # INR currency & Indian validation helpers
│   ├── App.tsx                 # HashRouter route definitions
│   ├── index.css               # Tailwind v4 theme & typography tokens
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Notes

- This is a frontend-only demonstration storefront. No real transactions, emails, or external API calls take place.
