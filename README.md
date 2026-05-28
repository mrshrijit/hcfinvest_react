# HCFInvest — Professional Trading & IB Commission Platform

<div align="center">

![HCFInvest Banner](https://img.shields.io/badge/HCFInvest-Trading%20Platform-blue?style=for-the-badge&logo=bitcoin)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)
![Socket.io](https://img.shields.io/badge/Socket.io-Realtime-010101?style=for-the-badge&logo=socket.io)

**A premium, secure administrative and client trading portal built on modern web paradigms.**  
Real-time price streaming via WebSockets · Aggregated institutional analytics · Automated IB (Introducing Broker) networks

</div>

---

## 📁 Project Structure

```
hcfinvest/
├── frontend/               # React + Vite client application
│   ├── src/
│   │   ├── components/     # Reusable UI components (AdminLayout, NavbarClient, etc.)
│   │   ├── pages/          # Route-level page components
│   │   ├── context/        # React context providers (ThemeContext, SidebarContext)
│   │   ├── modules/        # Feature modules (IB management)
│   │   └── utils/          # Utility helpers (auth, fetchInterceptor)
│   └── package.json
├── backend/                # Node.js + Express API server
│   ├── routes/             # API route handlers
│   ├── models/             # Mongoose database schemas
│   ├── scratch/            # Development seeders and test scripts
│   └── server.js           # Main server entry point
├── Documents/              # Project documentation (MD files, plans, walkthroughs)
├── Testing/                # QA verification notes and testing logs
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 18.3 + Vite 5 |
| **Styling** | TailwindCSS 3.4, Lucide Icons, MUI |
| **State Management** | React Context API + Zustand |
| **Charts** | Lightweight Charts (TradingView), Recharts |
| **Backend** | Node.js 20, Express.js |
| **Database** | MongoDB (Mongoose ODM) |
| **Real-time** | Socket.io (WebSockets) |
| **Caching** | Redis (ioredis) |
| **Auth** | JWT (jsonwebtoken) |
| **HTTP Client** | Axios |
| **Routing** | React Router DOM v6 |

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js ≥ 20.x
- MongoDB (local or Atlas)
- Redis (optional — app degrades gracefully without it)
- Git

---

### Backend Setup

```bash
# 1. Navigate to backend
cd backend

# 2. Install dependencies
npm install

# 3. Create and configure your .env file
cp .env.example .env
```

Configure `.env`:
```env
PORT=5002
MONGODB_URI=mongodb://127.0.0.1:27017/hcfinvest
JWT_SECRET=hcfinvest_jwt_secret_key_2025
NODE_ENV=development
ENABLE_LIVE_PERSIST=false
ENABLE_PERIODIC_HISTORY_SYNC=false
```

```bash
# 4. Seed the database (recommended for local development)
node scratch/seed_trading_accounts.js   # Seeds account types & trading accounts
node scratch/seed_trades.js             # Seeds trade history for KPI calculations

# 5. Start backend dev server
npm run dev
```

Backend runs at: **http://localhost:5002**

---

### Frontend Setup

```bash
# 1. Navigate to frontend
cd frontend

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Frontend runs at: **http://localhost:5173**

- Admin Panel: `http://localhost:5173/admin`
- Admin Login: `http://localhost:5173/admin/login`
- Client App: `http://localhost:5173/`

---

## 🔑 Key Admin Routes

| Route | Purpose |
|-------|---------|
| `/admin/dashboard` | Overview metrics & KPIs |
| `/admin/users` | Client management (edit, status, fund) |
| `/admin/trades` | Trade management (create, edit, close) |
| `/admin/earnings` | Revenue analytics & fee metrics |
| `/admin/copy-trade` | Master trader registry & approval queue |
| `/admin/analytics` | Market news & event calendar |
| `/admin/announcement` | Create & broadcast announcements |
| `/admin/kyc` | KYC document verification |
| `/admin/support` | Support ticket management |
| `/admin/ib-management` | Introducing Broker network |
| `/admin/competition` | Trading competition management |

---

## 🚀 Recent Platform Updates (Changelog)

The administrative registry and client experiences have been production-hardened with the following **8 major upgrades**:

---

### 1. 🔷 Sidebar Highlights & Scroll Focus Alignment
**Problem:** The admin sidebar lost its active highlight when navigating to deep sub-routes. Items below *Fund Management* caused the scroll position to reset to the top, making navigation inaccessible.

**Fix:**
- Implemented dynamic sub-route path-segment mapping in `isActive()` — parent items stay highlighted during nested navigations (e.g., `/admin/users/123` correctly highlights the *Users* item).
- Added `activeItemRef` with a route-change `useEffect` to call `.scrollIntoView({ block: 'nearest' })` — active item is always visible in the sidebar viewport.

**Files:** `frontend/src/components/AdminLayout.jsx`

---

### 2. 💰 Live Earnings KPI Metrics Integration
**Problem:** Admin earnings dashboard (`/admin/earnings`) showed static `$0.00` for Daily Yield, Weekly Reach, and Fee Infrastructure because no trade history existed.

**Fix:**
- Built `backend/scratch/seed_trades.js` — a temporal financial seeder generating multi-asset trades (forex, crypto, metals) across Today, Yesterday, Weekly, and Monthly intervals.
- Wired MongoDB aggregation pipelines to compute real-time KPI values from live trade data.

**Files:** `backend/scratch/seed_trades.js`, `backend/routes/admin.js`

---

### 3. 🎨 High-Contrast Trade Modals & Account Dropdowns
**Problem:** The "Select Account" dropdown was empty (no seeded data). All three trade modals (Create, Edit, Close) rendered with low-contrast dark backgrounds in light-theme environments, making text unreadable.

**Fix:**
- Created `backend/scratch/seed_trading_accounts.js` to seed standard account types and active trading accounts.
- Redesigned all three modals using a premium light-theme palette (`bg-white`, `text-slate-900`, `border-slate-200`) with proper contrast ratios.
- Added user-selection pre-validation: dropdown is disabled until a user is selected; alerts when a user has no active accounts.

**Files:** `frontend/src/pages/AdminTradeManagement.jsx`, `backend/scratch/seed_trading_accounts.js`

---

### 4. 🛡️ Market Analytics Crash Resolution
**Problem:** Accessing `/admin/analytics` or client Market Insights threw a fatal `TypeError: Cannot read properties of undefined (reading 'includes')` when news feed items were missing the `relatedCurrency` array property — rendering a full white blank screen.

**Fix:**
- Added defensive validation: `item.relatedCurrency && Array.isArray(item.relatedCurrency) && item.relatedCurrency.includes(...)` in both admin and client analytics pages.
- Added optional chaining `news.relatedCurrency?.map(...)` in the news card renderer.

**Files:** `frontend/src/pages/AdminAnalytics.jsx`, `frontend/src/pages/MarketInsights.jsx`

---

### 5. ✏️ Client Information Edit Modal
**Problem:** Clicking Edit on any client in the Users table opened a modal showing only the user's initials — all form fields were missing. The `lastName` field was not editable in the backend.

**Fix:**
- Built a complete edit form (First Name, Last Name, Email, Phone) with state binding, validation, and submit handlers.
- Extended the backend `PUT /api/admin-users-action/users/:id` to accept and persist the `lastName` field.

**Files:** `frontend/src/pages/AdminUserManagement.jsx`, `backend/routes/adminUserRoutes.js`

---

### 6. 🔄 Client Status Dropdowns & Missing Save Endpoint
**Problem:** Clicking a status dropdown or row checkbox triggered the parent row's click event, unintentionally navigating to the user detail page. The `PUT /api/admin/users/:id/status` endpoint was missing, causing 404 errors on every status change.

**Fix:**
- Injected `e.stopPropagation()` on both the checkbox `onClick` and status `<select>` `onClick` handlers.
- Created the missing `PUT /api/admin/users/:id/status` endpoint supporting `Active`, `Blocked`, and `Banned` state transitions with proper field hygiene.

**Files:** `frontend/src/pages/AdminUserManagement.jsx`, `backend/routes/admin.js`

---

### 7. 🏆 Active Master Traders — Fully Functional Actions
**Problem:** All action buttons (Eye/View, Trash/Delete) in the Master Registry tab at `/admin/copy-trade` were completely non-functional — clicking them produced no response.

**Fix:**
- **View Details** (`Eye` icon): Opens a premium profile modal showing display name, UID, status badge, commission %, platform share %, follower count, min capital, and broadcasting protocol details.
- **Suspend** (`X` icon, amber): Calls `PUT /api/copy/admin/suspend/:id` to halt the master's signal broadcasting.
- **Delete** (`Trash2` icon, red): Calls the new `DELETE /api/copy/admin/delete/:id` endpoint which gracefully stops all active follower copy-relations before permanently removing the master profile.

**Files:** `frontend/src/pages/AdminCopyTrade.jsx`, `backend/routes/copyTrading.js`

---

### 8. 📢 Announcement Tab — Blank Screen & Session Expiry Fix
**Problem:** Navigating to `/admin/announcement` showed a blank white screen for a few seconds before forcefully logging out the admin and redirecting to the login page.

**Root Cause:** The global `SessionMonitor` component was incorrectly checking the **client user token** (`token`) even when the current user was an admin on `/admin/...` routes. An expired client-facing JWT triggered `logout()` — clearing both admin and user tokens and force-redirecting to the login page.

**Fix:**
- Refactored `SessionMonitor` in `App.jsx` to be route-context-aware: checks `adminToken` on `/admin/...` paths and `token` on client paths.
- Added `Array.isArray(res.data)` validation in `Admin_Announcement.jsx`'s fetch function — prevents type-mismatch crashes if the API returns an unexpected non-array response.

**Files:** `frontend/src/App.jsx`, `frontend/src/pages/Admin_Announcement.jsx`

---

### 9. 📢 Announcement Management — Session Expiry on Click Resolution
**Problem:** Clicking on "Announcement Management" in the admin dashboard immediately expired the session, logging the administrator out and redirecting them to the login page.

**Root Cause:** The announcement endpoints (`GET /announcement/get/announcements`, etc.) were requested using `axios` without any authorization headers. The global fetch response interceptor detected a `401 Unauthorized` or `403 Forbidden` response from the server and executed the global security `logout()`.

**Fix:**
- Updated `Admin_Announcement.jsx` to extract `adminToken` dynamically from `localStorage`.
- Explicitly attached the `Authorization: Bearer ${adminToken}` header to all Axios calls (GET, POST, PUT, DELETE) on the page.
- Retained the original unprotected requests as commented-out blocks inline for codebase preservation.

**Files:** `frontend/src/pages/Admin_Announcement.jsx`

---

## 🧪 Development Scripts

```bash
# Backend seeders (run from /backend directory)
node scratch/seed_trading_accounts.js   # Seed account types & trading accounts
node scratch/seed_trades.js             # Seed trade history for KPI metrics
node scratch/test_endpoint.js           # Test announcement API endpoint
node scratch/test_announcements.js      # Inspect announcement DB records
node scratch/check_trading_accounts.js  # Verify seeded account data
node scratch/reset_admin.js             # Reset admin user credentials
```

---

## 🔐 Security Features

- **JWT Authentication** — Separate tokens for admin (`adminToken`) and client (`token`) sessions
- **AdminProtectedRoute** — Guards all `/admin/*` routes, redirects unauthenticated users to `/admin/login`
- **Global Fetch Interceptor** — Auto-injects auth headers and handles 401/403 session expiry
- **Route-Aware Session Monitor** — Validates correct token type based on current route context
- **Admin Host Guard** — Restricts admin panel access to approved domains in production (`admin.hcfinvest.com`)

---

## 📄 License

This project is proprietary software. All rights reserved © HCFInvest 2025.

---

<div align="center">
Built with ❤️ for the HCFInvest trading community
</div>
