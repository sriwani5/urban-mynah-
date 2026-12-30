# Urban Mynah Studio

Full-stack e-commerce storefront for **Urban Mynah** (*Walls Hold Stories*), a handcrafted dreamcatcher, wall decor, mixed-media art, and natural-fibre accessories brand founded by **Sriwani Choudhary**. Built with a **React + TypeScript** frontend and a **Node.js + Express + TypeScript** backend following the **MVC** architecture.

- **Live Storefront:** https://urban-mynah.vercel.app
- **Backend API:** https://urban-mynah-backend.onrender.com

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, Leaflet (OpenStreetMap), QRCode
- **Backend:** Node.js, Express 5, TypeScript, Mongoose (MongoDB Atlas with local JSON fallback)
- **Media & Email:** Cloudinary (image uploads), Nodemailer (pooled Gmail SMTP for auth, OTP & order emails)
- **Security & Auth:** `bcryptjs`, `jsonwebtoken` (JWT), server-side session revocation, Role-Based Access Control (`USER`, `MANAGER`, `ADMIN`), `helmet`, `express-rate-limit`
- **Testing & CI:** Vitest + Supertest API suite, GitHub Actions (`typecheck`, `build`, and automated backend tests)

---

## Project Structure

```text
Urban_Mynah/
├── .github/workflows/ci.yml        # CI pipeline (frontend + backend checks)
├── backend/
│   ├── src/
│   │   ├── config/db.ts            # MongoDB Atlas + local store.json persistence
│   │   ├── controllers/            # auth, user, product, order, customisation, payment, newsletter, upload
│   │   ├── middlewares/            # verifyToken (JWT + session), authorizeRoles (RBAC)
│   │   ├── models/                 # TypeScript models & initial catalog data
│   │   ├── routes/                 # REST API route modules
│   │   ├── services/emailService.ts# Pooled SMTP emails (welcome, login, OTP, orders)
│   │   ├── app.ts                  # Express app, CORS, Helmet, rate limiters
│   │   └── server.ts               # Server entry point
│   ├── tests/api.test.ts           # Vitest + Supertest integration tests
│   └── package.json
├── public/                         # Brand assets, founder portrait & product photography
├── src/
│   ├── controllers/                # useAuthController, useShopController
│   ├── models/                     # productModel, authModel, productApiModel
│   ├── services/                   # api.ts, locationService.ts (Nominatim + BigDataCloud)
│   └── views/                      # Header, Hero, Product Grid, Cart/Checkout, Map Picker, My Account, About Us, Footer
├── package.json
└── tailwind.config.js
```

---

## Key Features

### Storefront & Shopping Experience
- **Editorial Storefront:** Classic `Times New Roman` typography, uncropped `object-contain` Hero & product cards, uniform `Bestseller` / `Latest release` badges, live search, category/price/badge filters, and a **Meet the Founder** modal featuring Sriwani Choudhary's portrait and note.
- **Frictionless Cart & Direct Buy Now:**
  - `Add to Bag` keeps the shopper on the current page with toast confirmation and header badge feedback.
  - `Buy Now` skips the bag list and opens directly on **Shipping & Checkout**.
- **Precise Location & Checkout Validation:**
  - Interactive **Pick on Map** modal (Leaflet + OpenStreetMap search, click/drag pin, and GPS snap) plus one-tap **Use GPS** street-level reverse geocoding (`zoom=18`) to auto-fill Shipping Address, City, and Pincode.
  - Strict 10-digit numeric validation for mobile numbers on both client and server.
- **Direct UPI QR Checkout:**
  - Generates dynamic studio UPI QR codes (`7019061213@kotakbank` / `Urban Mynah Studio`) with server-side order pricing, duplicate UTR prevention (`409 Conflict`), and Admin UTR verification.
- **Customisations & Verified Reviews:**
  - Bespoke customisation request form saved to the backend with instant WhatsApp studio handoff.
  - Verified buyer star ratings & reviews (1 review per user per product) and real-time average calculation.

### Authentication, Recovery & Admin Console
- **My Account (`USER`, `MANAGER`, `ADMIN`):**
  - Unified Sign In, Create Account, and **Forgot Password** (6-digit email OTP valid for 10 minutes, brute-force lockout after 5 wrong attempts, and automatic revocation of older sessions).
  - Pooled Gmail SMTP notifications for account registration, sign-in alerts, password reset OTPs, and order updates.
  - Logged-in quick shortcuts for **Go to Bag / Cart**, **Go to Orders**, and saved wishlist pieces.
- **Admin Dashboard:**
  - Manage catalog products (create, edit, delete, Cloudinary image upload), verify UPI UTR payments, update order statuses (`PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED`), track customisation requests, and manage user roles (with self-demotion protection).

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

Runs on `http://localhost:5000`.

### 2. Start the Frontend

From the project root:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (for example, `http://localhost:3000` or `http://localhost:3001`).

### Default Local Admin Credentials
- **Email:** `admin@urbanmynah.com`
- **Password:** `Admin@123` (or `ADMIN_PASSWORD` from `.env`)

---

## API Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Server health check |
| `GET` | `/api/ping` | Public | Lightweight uptime ping (`pong`) |
| `POST` | `/api/auth/register` | Public | Register a new `USER` account |
| `POST` | `/api/auth/login` | Public | Authenticate and issue JWT + session |
| `POST` | `/api/auth/forgot-password` | Public | Send 6-digit password reset OTP email |
| `POST` | `/api/auth/reset-password` | Public | Verify OTP and set a new password |
| `GET` | `/api/auth/me` | Authenticated | Get current user profile |
| `POST` | `/api/auth/logout` | Authenticated | Revoke active session |
| `GET` | `/api/users` | `ADMIN` | List all registered users |
| `PATCH` | `/api/users/:id/role` | `ADMIN` | Update a user's role |
| `GET` | `/api/products` | Public | Fetch product catalog |
| `POST` | `/api/products` | `ADMIN` | Publish a new product |
| `PATCH` | `/api/products/:id` | `ADMIN` | Update an existing product |
| `DELETE` | `/api/products/:id` | `ADMIN` | Remove a product |
| `POST` | `/api/products/:id/reviews` | Authenticated | Submit product rating & review |
| `GET` | `/api/payments/upi-config` | Public | Fetch studio UPI payee configuration |
| `POST` | `/api/orders` | Public / User | Create UPI order with UTR verification |
| `GET` | `/api/orders/my` | Authenticated | Fetch logged-in user's orders |
| `GET` | `/api/orders` | `ADMIN` | Fetch all studio orders |
| `PATCH` | `/api/orders/:id/verify-payment` | `ADMIN` | Mark UPI payment verified (`PAID`) |
| `PATCH` | `/api/orders/:id/status` | `ADMIN` | Update shipping / delivery status |
| `POST` | `/api/customisations` | Public / User | Submit custom order request |
| `GET` | `/api/customisations` | `ADMIN`, `MANAGER` | List customisation requests |
| `POST` | `/api/newsletter` | Public | Subscribe email to studio updates |
| `POST` | `/api/uploads` | `ADMIN` | Upload product image to Cloudinary |

---

## Scripts

### Backend (`backend/`)
- `npm run dev` — Start development server (`tsx watch`)
- `npm run build` — Compile TypeScript to `dist/`
- `npm start` — Run compiled production server
- `npm test` — Run Vitest + Supertest API test suite

### Frontend (root)
- `npm run dev` — Start Vite dev server
- `npx tsc --noEmit` — Run TypeScript typecheck
- `npm run build` — Build production bundle

---

## Production Environment Variables

### Backend (Render)
| Variable | Description |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `PORT` | Server port (default `5000`) |
| `JWT_SECRET` | Secret key for signing JWT tokens |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `1d`) |
| `ADMIN_PASSWORD` | Password for seeded `admin@urbanmynah.com` |
| `ALLOWED_ORIGINS` | Allowed frontend origin (e.g. `https://urban-mynah.vercel.app`) |
| `MONGO_URI` | MongoDB Atlas connection string |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `UPI_ID` | Studio UPI ID (`7019061213@kotakbank`) |
| `UPI_PAYEE_NAME` | Payee name (`Urban Mynah Studio`) |
| `SMTP_HOST` | SMTP host (`smtp.gmail.com`) |
| `SMTP_PORT` | SMTP port (`587`) |
| `SMTP_USER` | Gmail SMTP sender address |
| `SMTP_PASS` | 16-character Gmail App Password |
| `SMTP_FROM` | Formatted sender name and email |

### Frontend (Vercel)
| Variable | Description |
| :--- | :--- |
| `VITE_API_URL` | Deployed backend API URL (`https://urban-mynah-backend.onrender.com/api`) |
