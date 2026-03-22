# ShopEase

## Overview

Full-stack e-commerce application built with React, Node.js, Express, MongoDB Atlas, and JWT authentication.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **Frontend**: React + Vite + Tailwind CSS (artifacts/shopease)
- **Backend**: Express 5 API server (artifacts/api-server)
- **Database**: MongoDB Atlas via Mongoose (no Drizzle/PostgreSQL)
- **Authentication**: JWT tokens (jsonwebtoken + bcryptjs)
- **Validation**: Zod, API codegen via Orval (OpenAPI spec)
- **Routing**: Wouter (frontend)

## Structure

```text
artifacts/
├── api-server/         # Express API server (MongoDB + JWT)
│   ├── src/
│   │   ├── models/     # Mongoose models: User, Product, Cart, Order
│   │   ├── middleware/ # JWT auth middleware
│   │   ├── routes/     # auth, products, cart, orders
│   │   ├── seed.ts     # Seeds products + admin user on startup
│   │   └── app.ts      # Express app + MongoDB connection
└── shopease/           # React + Vite frontend
    └── src/
        ├── pages/      # Home, Products, ProductDetail, Cart, Checkout, Orders, Login, Register, AdminDashboard
        ├── components/ # Layout, ProductCard, Loader
        ├── hooks/      # use-auth, use-products, use-cart, use-orders
        └── lib/        # auth helpers, utils
lib/
├── api-spec/           # OpenAPI 3.1 spec (source of truth)
├── api-client-react/   # Generated React Query hooks
└── api-zod/            # Generated Zod schemas
```

## Environment Variables / Secrets Required

- `MONGODB_URI` — MongoDB Atlas connection string
- `JWT_SECRET` — JWT signing secret

## Default Admin Account

On first startup, a default admin account is seeded:
- Email: `admin@shopease.com`
- Password: `admin123456`

## API Routes

All routes prefixed with `/api`:

- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get current user (auth required)
- `GET /api/products` — List products (search, category, page, limit)
- `GET /api/products/:id` — Get single product
- `POST /api/products` — Create product (admin only)
- `PUT /api/products/:id` — Update product (admin only)
- `DELETE /api/products/:id` — Delete product (admin only)
- `GET /api/cart` — Get cart (auth required)
- `POST /api/cart` — Add to cart
- `PUT /api/cart/:productId` — Update quantity
- `DELETE /api/cart/:productId` — Remove from cart
- `DELETE /api/cart` — Clear cart
- `GET /api/orders` — Get user orders
- `POST /api/orders` — Create order from cart
- `GET /api/orders/:id` — Get single order

## MongoDB Atlas Setup

The cluster must allow connections from all IPs (0.0.0.0/0) in the Network Access settings.

## Codegen

Run `pnpm --filter @workspace/api-spec run codegen` to regenerate API client hooks and Zod schemas after modifying `lib/api-spec/openapi.yaml`.
