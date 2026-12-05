# Urban Mynah

Full-stack web application for **Urban Mynah**, a handcrafted dreamcatcher and wall decor storefront, built with a React + TypeScript frontend and a Node.js + Express + TypeScript backend following the MVC pattern.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons
- **Backend:** Node.js, Express 5, TypeScript
- **Security & Auth:** `bcryptjs` password hashing, `jsonwebtoken` (JWT), server-side session tracking, Role-Based Access Control (RBAC)
- **CI:** GitHub Actions (typecheck and production build for both frontend and backend)

---

## Project Structure

```text
Urban_Mynah/
├── .github/workflows/ci.yml   # CI pipeline (typecheck + build)
├── backend/
│   ├── src/
│   │   ├── config/env.ts      # Environment configuration
│   │   ├── controllers/       # auth, user, product controllers
│   │   ├── middlewares/       # verifyToken (JWT + session), authorizeRoles (RBAC)
│   │   ├── models/            # user, session, product models
│   │   ├── routes/            # auth, user, product routes
│   │   ├── types/             # TypeScript interfaces & Role types
│   │   ├── app.ts             # Express app setup
│   │   └── server.ts          # Server entry point
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── src/
│   ├── controllers/           # useAuthController, useShopController
│   ├── models/                # authModel, productApiModel, productModel
│   └── views/                 # Storefront, modals, header, cart, profile
├── package.json
└── tsconfig.json
```

---

## Implemented Features (Stage 1)

1. **Authentication & Session Management**
   - Unified Sign In and Create Account flow.
   - Passwords are hashed with `bcryptjs` before storage and never returned in API responses.
   - Login issues a signed JWT tied to an active server-side session (`sessionId`).
   - Logging out (`POST /api/auth/logout`) revokes the server-side session so the token can no longer be used.

2. **Role-Based Access Control (RBAC)**
   - Three roles: `USER`, `MANAGER`, and `ADMIN`.
   - Public registration always assigns the `USER` role.
   - Route-level protection using `verifyToken` (authentication) and `authorizeRoles(...)` (authorization).
   - Role-specific UI in the Studio Patron Profile modal:
     - `USER` sees their profile, shopping bag shortcut, and saved wishlist.
     - `MANAGER` gets access to the Manager Console.
     - `ADMIN` gets access to the Admin Management Console.

3. **Admin Product Management**
   - Admins can publish new products (name, price, category, tag, image URL, description) directly from the Admin Management Console.
   - Admins can delete products from the catalog.
   - Updates reflect immediately on the storefront for all visitors and logged-in users.

---

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### 1. Start the Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

The backend runs on `http://localhost:5000`.

### 2. Start the Frontend

From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (for example, `http://localhost:5173` or `http://localhost:3001`).

### Default Seeded Admin Account

For local testing, one admin account is seeded on server startup:

- **Email:** `admin@urbanmynah.com`
- **Password:** `Admin@123`

---

## API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `POST` | `/api/auth/register` | Public | Register a new `USER` account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive JWT |
| `GET` | `/api/auth/me` | Authenticated | Get current user profile |
| `POST` | `/api/auth/logout` | Authenticated | Revoke active session |
| `GET` | `/api/users/dashboard` | `USER`, `MANAGER`, `ADMIN` | User dashboard endpoint |
| `GET` | `/api/users/manager` | `MANAGER`, `ADMIN` | Manager reports endpoint |
| `GET` | `/api/users` | `ADMIN` | List all registered users |
| `PATCH` | `/api/users/:id/role` | `ADMIN` | Update a user's role |
| `GET` | `/api/products` | Public | Fetch catalog additions and removals |
| `POST` | `/api/products` | `ADMIN` | Publish a new product |
| `DELETE` | `/api/products/:id` | `ADMIN` | Remove a product from the catalog |

---

## Scripts

### Backend (`backend/`)
- `npm run dev` — Start development server with `tsx watch`
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server

### Frontend (root)
- `npm run dev` — Start Vite dev server
- `npx tsc --noEmit` — Run TypeScript check
- `npm run build` — Build production bundle
