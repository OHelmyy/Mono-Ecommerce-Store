# MONO — Editorial Fashion & Lifestyle Store

A minimalist, mobile-first e-commerce storefront built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Redux Toolkit**, **RTK Query**, **React Router**, **React Hook Form**, **Zod**, and **Sonner**.

> **Live Demo:** [https://your-live-demo-url.vercel.app](https://mono-ecommerce-store.vercel.app/about)  
> **Portfolio Project** by **Omar Helmy** — Powered by [DummyJSON](https://dummyjson.com) and browser `localStorage`. Payment and checkout are simulated for demo purposes.

## Development Journey

This project was built through a structured, spec-driven workflow:

1. **Architecture & Planning**: Used **Claude** to plan the 8-phase roadmap and architecture in [MONO_Ecommerce_Full_Project_Plan.md](./MONO_Ecommerce_Full_Project_Plan.md).
2. **UI/UX Design**: Designed the desktop and mobile storefronts in [**Google Stitch**](https://stitch.google.com/projects/16692154752824150031) and documented the tokens in [mono_design_system.md](./mono_design_system.md).
3. **Guidance**: Guided phase-by-phase with **Antigravity** to keep in track with the plan, using both markdown specs as the single source of truth.

## Features

- **Editorial Storefront**: Warm off-white (`#F4F1EB`), near-black (`#171717`), and vibrant lime (`#C5E86C`) design system with `Space Grotesk` and `Inter`.
- **Product Discovery**: Curated fashion & accessories catalog with debounced search, category filters, sorting, pagination, and URL search-param persistence.
- **Product Details**: Image gallery, quantity selector, wishlist toggle, and related pieces.
- **Cart & Wishlist**: Slide-out cart drawer, full `/cart` and `/wishlist` pages, and automatic `localStorage` persistence.
- **Demo Checkout & Orders**: Validated checkout form (`React Hook Form` + `Zod`), order confirmation, and local order history (`/orders`).

## Getting Started

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```
