# Dealio

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express%205-339933?style=flat&logo=node.js&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Prisma-4169E1?style=flat&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-Upstash-DC382D?style=flat&logo=redis&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)

**Dealio** is a full-stack quotation marketplace connecting **Customers** with verified **Enterprises** (managed by Enterprise Managers) and **Admins** in a structured deal-management workflow. It is **not** a freelancing platform — it is built for buyers and organizations to source products (especially bulk and wholesale orders) at competitive prices from verified sellers across different regions.

---

## Table of Contents

- [Overview & Problem Solved](#overview--problem-solved)
- [Implemented Features](#implemented-features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Core Business Workflows](#core-business-workflows)
- [Project Structure](#project-structure)
- [Authentication, Security & Validation](#authentication-security--validation)
- [Environment Variables](#environment-variables)
- [Local Development Setup](#local-development-setup)
- [Author](#author)

---

## Overview & Problem Solved

When customers need to purchase products — especially in bulk or wholesale quantities — they are often limited to visiting nearby local shops. Because pricing and availability vary significantly across cities and regions, buyers frequently overpay or settle for fewer options simply because they cannot easily reach verified sellers elsewhere.

**Dealio solves this problem:**

- **Customers** post a single quotation request describing their product requirements and quantities.
- **Verified Enterprises** from different locations review the request and submit competitive proposals with their pricing, delivery timelines, and terms.
- **AI-Powered Comparison** helps customers evaluate multiple offers side by side and choose the best value.
- **Real-Time Communication & Trusted Payments** allow both sides to clarify requirements via chat or video call and complete transactions securely through Razorpay, with admin-verified payouts.

---

## Implemented Features

- **Authentication & Role-Based Access**: Customer and Enterprise registration, email OTP verification, login/logout, JWT access & refresh token rotation via HTTP-only cookies, password reset, email change, and phone OTP verification for `ADMIN`, `CUSTOMER`, and `ENTERPRISE_MANAGER` roles.
- **Customer Quotation Request Management**: Create quotation requests with category/subcategory selection, filter and paginate requests, view request details, view recent requests, and cancel active requests.
- **Enterprise Quotation Management**: Browse open customer quotation requests, inspect request details, and mark requests as not interested.
- **Proposal Submission & Management**: Submit structured proposals with pricing and delivery details, withdraw pending proposals, track accepted requests, and request deal completion.
- **AI-Powered Proposal Comparison**: Compare multiple received proposals for a quotation request using AI-generated evaluation and recommendations.
- **Dealio AI Assistant**: Context-aware floating AI chat assistant (`AiChatWidget`) for customers and enterprise managers with persistent conversation history.
- **Real-Time Chat & Video Calling**: Socket.IO real-time messaging between customers and enterprise managers with image attachments, plus LiveKit integration for video calling.
- **Online Payments, Payouts & Reports**: Razorpay checkout, payment verification and failure handling, downloadable PDF receipts, enterprise financial overview with PDF export, and admin payment management with payout recording and PDF/Excel exports.
- **Profile & Enterprise Verification**: Customer profile and avatar cropping/upload, enterprise profile, KYC document submission/updates, bank record management, and admin approval/rejection workflows.
- **Notifications & Platform Settings**: Real-time unread notification count, mark-as-read / mark-all-as-read, admin-configurable commission rate, and Redis-cached maintenance mode.

---

## Tech Stack

| Category                      | Technologies                                                                                                                                                                    |
| :---------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Frontend**                  | React 19, TypeScript, Vite, Tailwind CSS v4, React Router DOM v7, Zustand, React Hook Form, Zod, Axios, Recharts, Lucide React, React Toastify, React Markdown, React Easy Crop |
| **Backend**                   | Node.js, Express 5, TypeScript, Zod, Multer, PDFKit, ExcelJS, Nodemailer                                                                                                        |
| **Database & ORM**            | PostgreSQL, Prisma (`@prisma/client`, `@prisma/adapter-pg`), `pg`                                                                                                               |
| **Authentication & Security** | JSON Web Tokens (`jsonwebtoken`), `bcrypt`, `cookie-parser`, `helmet`, `cors`, `express-rate-limit`                                                                             |
| **AI Integration**            | Google GenAI (`@google/genai`), Groq (`groq-sdk`), VoyageAI (`voyageai`)                                                                                                        |
| **Real-Time Communication**   | Socket.IO (`socket.io`, `socket.io-client`), LiveKit (`livekit-server-sdk`, `livekit-client`, `@livekit/components-react`)                                                      |
| **Cloud Storage**             | AWS S3 (`@aws-sdk/client-s3`, `@aws-sdk/s3-request-presigner`)                                                                                                                  |
| **Payment Integration**       | Razorpay (`razorpay`)                                                                                                                                                           |
| **Caching & Infrastructure**  | Redis / Upstash (`redis`, `rate-limit-redis`), Morgan                                                                                                                           |

---

## System Architecture

```mermaid
graph TD
  Users["Customers, Enterprises & Admins"] --> ReactApp["React 19 Web App"]
  ReactApp -->|"REST API"| ExpressAPI["Express 5 API"]
  ReactApp -->|"Socket.IO"| Realtime["Real-Time Chat & Notifications"]
  ReactApp -->|"WebRTC"| LiveKit["LiveKit Video Calling"]

  ExpressAPI --> Security["Auth, RBAC, Zod & Rate Limiter"]
  Security --> Modules["11 Clean Architecture Modules"]
  Realtime --> Modules

  Modules --> Postgres[("PostgreSQL & Prisma")]
  Modules --> Redis[("Redis / Upstash")]
  Modules --> S3["AWS S3 Storage"]
  Modules --> Razorpay["Razorpay"]
  Modules --> AI["Google GenAI, Groq & VoyageAI"]
  Modules --> Mail["Nodemailer"]
```

---

## Core Business Workflows

### 1. Quotation Request, Proposal & Payout Lifecycle

```text
Customer Creates Quotation Request
        |
        v
Verified Enterprises View Request & Submit Proposals
        |
        v
Customer Compares Proposals (AI-Assisted) & Accepts Best Offer
        |
        v
Customer Pays via Razorpay Checkout -> Enterprise Fulfills & Requests Completion
        |
        v
Customer Approves Completion -> Admin Records Enterprise Payout
```

### 2. Real-Time Chat & Video Calling

```mermaid
graph LR
  A["Proposal Accepted"] --> B["Customer & Enterprise Open Chat"]
  B --> C["Socket.IO Real-Time Messaging & S3 Images"]
  B --> D["LiveKit Video Call Session"]
```

---

## Database ER Overview

```mermaid
graph LR
  Users["USERS"] -->|"1:N"| Quotations["QUOTATION_REQUESTS"]
  Users -->|"1:1"| Enterprises["ENTERPRISES"]
  Quotations -->|"1:N"| Proposals["PROPOSALS"]
  Enterprises -->|"1:N"| Proposals
  Proposals -->|"1:N"| Payments["PAYMENTS"]
  Proposals -->|"1:N"| Payouts["ENTERPRISE_PAYOUTS"]
  Users -->|"1:N"| Chats["CHATS"]
  Chats -->|"1:N"| Messages["MESSAGES"]
```

---

## Project Structure

```text
Dealio/
├── README.md
├── backend/
│   ├── prisma/                  # Prisma schema and database migrations
│   └── src/
│       ├── app/                 # Express app, middlewares, server bootstrap
│       ├── config/              # Zod-validated environment configuration
│       ├── infrastructure/      # PostgreSQL, Redis, S3, and logging setup
│       ├── shared/              # Base repository/usecase, route constants, shared helpers
│       └── modules/             # Clean Architecture modules (domain, application, infrastructure, presentation)
│           ├── ai/
│           ├── auth/
│           ├── category-management/
│           ├── chat/
│           ├── dashboard/
│           ├── notification/
│           ├── payment/
│           ├── platform-settings/
│           ├── profile/
│           ├── quotation-management/
│           └── user-management/
└── frontend/
    ├── public/                  # Static assets and Dealio logos
    └── src/
        ├── app/                 # Router, Axios instance, app setup
        ├── components/          # Shared layouts (Admin, Customer, Enterprise, Public) & UI components
        ├── constants/           # APP_ROUTES, API_ROUTES, enterprise constants
        ├── features/            # Feature modules (pages, components, services, types)
        ├── hook/                # Custom React hooks
        ├── pages/               # Public, legal, and error pages
        └── stores/              # Zustand state stores
```

---

## Authentication, Security & Validation

- **HTTP-Only Cookie Authentication**: Access and refresh tokens are issued and cleared via shared helpers (`setAuthCookies`, `clearAuthCookies`) with `httpOnly`, `sameSite: "lax"`, and `secure` in production.
- **JWT & Refresh Token Rotation**: Short-lived JWT access tokens paired with Redis-backed refresh tokens (`refresh-token.service.ts`) for secure session renewal and logout revocation.
- **Password & OTP Security**: Passwords hashed with `bcrypt`, plus Redis-backed OTP verification for registration, password reset, email change, and phone verification.
- **Role-Based Access Control**: `authMiddleware` and `requireRole(...)` enforce `ADMIN`, `CUSTOMER`, and `ENTERPRISE_MANAGER` permissions on every protected route.
- **Rate Limiting**: Redis-backed `globalRateLimiter`, `authLimiter`, `otpRateLimiter`, and `resendOtpRateLimiter` protect against brute-force and abuse.
- **Input Validation & Headers**: Zod schemas validate all request bodies, query parameters, and route params via `validateRequest`; `helmet`, `cors` (with `credentials: true`), and `app.set("trust proxy", 1)` secure HTTP traffic behind reverse proxies.

---

## Environment Variables

Configure `backend/.env` based on `backend/src/config/env.schema.ts`:

| Variable                                                                         | Description                       | Example Placeholder                                |
| :------------------------------------------------------------------------------- | :-------------------------------- | :------------------------------------------------- |
| `NODE_ENV`                                                                       | Runtime environment               | `development`                                      |
| `PORT`                                                                           | Backend server port               | `5000`                                             |
| `CLIENT_URL`                                                                     | Frontend origin for CORS          | `http://localhost:5173`                            |
| `DATABASE_URL`                                                                   | PostgreSQL connection string      | `postgresql://user:password@localhost:5432/dealio` |
| `REDIS_URL`                                                                      | Redis / Upstash connection URL    | `redis://localhost:6379`                           |
| `SMTP_USER` / `SMTP_PASS`                                                        | Nodemailer SMTP credentials       | `your-email@example.com`                           |
| `JWT_SECRET`                                                                     | Secret key for signing JWTs       | `your-jwt-secret`                                  |
| `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET_NAME` | AWS S3 configuration              | `ap-south-1`                                       |
| `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET`                           | LiveKit video calling credentials | `wss://your-livekit-host`                          |
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`                                         | Razorpay payment gateway keys     | `rzp_test_xxxxxxxx`                                |

---

## Local Development Setup

### Prerequisites

- Node.js
- PostgreSQL
- Redis (local or Cloud)

### 1. Clone the Repository

```bash
git clone https://github.com/Sinan-kp10/Dealio
cd Dealio
```

### 2. Backend Setup

```bash
cd backend
npm install
npx prisma migrate deploy
npm run dev
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 4. Production Build

```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

---

## Author

**Muhammed Sinan KP** — [GitHub](https://github.com/Sinan-kp10)

---

<p align="center">
  <strong>Dealio</strong> &mdash; Built with a focus on transparent sourcing, reliable workflows, and trusted deals.<br />
  <em>Source smarter. Deal better.</em>
</p>
