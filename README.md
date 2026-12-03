# URL Shortener Client

A responsive React frontend for the Authenticated URL Shortener application. Built with React, Vite, TypeScript, and React Router using a clean **Repository Pattern** architecture with DTOs, mappers, dependency injection, custom hooks, and strict layer separation.

---

## Features

- **User Registration** with email OTP verification flow
- **OTP Verification Page** with 6-digit input, countdown timer, and resend functionality
- **Secure Login** with error handling and post-login redirect
- **Session Restoration** — automatically restores authentication state on page refresh via `/api/auth/me`
- **Protected & Public-Only Routes** — route-level navigation guards
- **URL Shortener Dashboard** — shorten URLs, view links, copy short URLs, track click counts, and delete links
- **Duplicate URL Protection** — canonical client-side pre-check, backend `409` (`URL_ALREADY_EXISTS`) error display, and state deduplication so duplicate links never enter UI state
- **Centralized HTTP Transport (`ApiClient`)** with typed errors (`statusCode`, `code`, `errors`) and automatic credential/Bearer token handling
- **Repository Pattern + DI** — pages and components never issue direct HTTP calls

---

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| Framework | React 19 |
| Build Tool | Vite 8 |
| Language | TypeScript (strict mode) |
| Routing | React Router v7 |
| State Management | React Context API & Custom Hooks |
| Architecture | Repository Pattern + Services + Mappers + DI Container |
| HTTP Client | Native Fetch (`ApiClient` wrapper) |
| Icons | Lucide React |
| Styling | Custom CSS (CSS Variables) |

---

## Application Architecture

```
Pages / Components (RegisterPage, LoginPage, VerifyOtpPage, DashboardPage, Navbar)
    │  (no direct API calls)
    ▼
Hooks & Context (useAuth, useUrls, AuthContext)
    │
    ▼
Application Services (AuthService, UrlService) — depend on Repository interfaces
    │
    ▼
Repositories (AuthRepository, UrlRepository) — implement IAuthRepository / IUrlRepository
    │
    ▼
Mappers & DTOs (AuthMapper, UrlMapper, dtos/*) — API DTO <-> Frontend Domain Models
    │
    ▼
Centralized HTTP Layer (ApiClient in src/services/api.ts)
    │
    ▼
URL Shortener REST API
```

### Directory Structure

```
src/
├── components/              # Reusable UI components (Navbar)
├── constants/               # Centralized API route constants (apiRoutes.ts)
├── context/                 # AuthContext provider & context object
├── di/                      # Frontend dependency injection container (container.ts)
├── dtos/                    # API request/response DTO interfaces
├── hooks/                   # Custom React hooks (useAuth, useUrls)
├── interfaces/
│   ├── repositories/        # IAuthRepository, IUrlRepository
│   └── services/            # IAuthService, IUrlService
├── mappers/                 # AuthMapper, UrlMapper (DTO <-> Domain transforms)
├── pages/                   # LoginPage, RegisterPage, VerifyOtpPage, DashboardPage
├── repositories/            # AuthRepository, UrlRepository
├── routes/                  # ProtectedRoute & PublicOnlyRoute guards
├── services/                # Centralized ApiClient (api.ts), AuthService, UrlService
├── types/                   # Frontend domain models (auth.types.ts, url.types.ts)
├── utils/                   # URL normalization & ApiClientError (urlNormalizer.ts, errors.ts)
├── App.tsx                  # BrowserRouter & route configuration
└── main.tsx                 # React DOM mount point
```

---

## Prerequisites

- Node.js v20 or higher
- npm v9 or higher
- The [url-shortener-api](https://github.com/mhdadil-kk/url-shortener-api) backend running locally or deployed

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/mhdadil-kk/url-shortener-client.git
cd url-shortener-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Open `.env` and set your backend URL:

```env
VITE_API_BASE_URL=http://localhost:5000
```

### 4. Start development server

```bash
npm run dev
```

The client starts on `http://localhost:5173`.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run build` | Type-check (`tsc -b`) and build for production (`dist/`) |
| `npm run lint` | Run ESLint across the codebase |
| `npm run preview` | Preview the production build locally |

---

## Environment Variables

| Variable | Required | Description |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Yes | Backend API base URL (no trailing slash) |

---

## Pages & Routes

| Route | Guard | Description |
| :--- | :--- | :--- |
| `/` | Protected | Redirects to `/dashboard` (or `/login` if unauthenticated) |
| `/register` | Public Only | User registration form |
| `/verify-otp` | Public Only | Email OTP verification and resend flow |
| `/login` | Public Only | User login form |
| `/dashboard` | Protected | URL shortening & analytics dashboard |
| `*` | None | 404 Not Found page |

---

## Related Repositories

- **Backend API**: [url-shortener-api](https://github.com/mhdadil-kk/url-shortener-api) — Express, TypeScript, MongoDB
