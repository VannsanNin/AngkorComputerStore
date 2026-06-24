# Angkor Computer Store

A full-stack e-commerce web application for a Cambodia-based computer and electronics retailer, built with React and Supabase.

## Features

- **Product browsing** — Browse by category, search, filter by brand/price, and sort
- **Product details** — Image galleries, specifications, ratings, and reviews
- **Shopping cart** — Add/remove items, update quantities, persists via localStorage
- **Wishlist** — Save favorites (synced to Supabase for logged-in users)
- **User authentication** — Register, login/logout, remember-me, email confirmation
- **Checkout flow** — Shipping address, payment info, order confirmation
- **Order tracking** — Order history with status progress (Pending → Processing → Shipped → Delivered)
- **Admin dashboard** — Manage products/orders/customers, view stats (protected route)
- **SEO** — Dynamic meta titles and descriptions via react-helmet-async

## Tech Stack

| Category          | Technology                        |
| ----------------- | --------------------------------- |
| Build tool        | Vite 5.4                          |
| UI framework      | React 18.3                        |
| Routing           | React Router DOM v6               |
| Backend / Auth    | Supabase (PostgreSQL + Auth)      |
| Styling           | Tailwind CSS v3.4                 |
| Animations        | Framer Motion v11                 |
| Icons             | Lucide React v0.441               |

## Getting Started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build
npm run preview   # preview production build
```

## Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=<your-supabase-project-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

## Project Structure

```
src/
  main.jsx                Entry point
  App.jsx                 Routes and context providers
  index.css               Tailwind directives and custom styles
  lib/supabaseClient.js   Supabase client setup
  context/                AuthContext, CartContext, WishlistContext
  components/
    auth/                 ProtectedRoute
    common/               ProductCard, ScrollToTop, SEO, StarRating
    layout/               Navbar, Footer, Layout
  pages/                  Home, Products, ProductDetails, Cart, Checkout,
                          Wishlist, OrderTracking, AdminDashboard, About,
                          Contact, Login, Register, NotFound
```
