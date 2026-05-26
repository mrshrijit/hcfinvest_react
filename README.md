# HCFInvest - Professional Trading & IB Commission Platform

A premium, secure administrative and client trading portal built on modern web paradigms. Featuring real-time price streaming via WebSockets, aggregated institutional analytics, and automated IB (Introducing Broker) networks.

---

## 🚀 Recent Platform Updates (Change Log)

The administrative registry and client experiences have been drastically polished with the following 8 major upgrades:

### 1. Sidebar Highlights & Scroll Focus Alignment (`Issue 7`)
* **Problem**: The admin sidebar lost its active highlight when navigating to deep sub-routes (like user details or competition management). Additionally, navigating to menu items located near the bottom of the sidebar list (below *Fund Management*) caused the sidebar scroll viewpoint to reset to the top.
* **Solution**:
  - Implemented dynamic sub-route path-segment mapping in `isActive` so parent sidebar options stay highlighted during nested navigations.
  - Implemented React `activeItemRef` and an automatic route-change `useEffect` hook to call `.scrollIntoView({ block: 'nearest', behavior: 'auto' })` so the active sidebar item is always centered in the viewpoint.

### 2. Live Earnings KPI Metrics Integration (`Issue 6`)
* **Problem**: Admin earnings reports displayed dummy `$0.00` metrics due to a lack of active transaction history.
* **Solution**:
  - Developed a temporal financial seeder (`backend/scratch/seed_trades.js`) to generate simulated forex, crypto, and metal trades across multi-horizon intervals (Today, Yesterday, Weekly, Monthly).
  - Wired live calculations for **Daily Yield**, **Weekly Reach**, and **Fee Infrastructure** using real-time MongoDB aggregations.

### 3. High-Contrast Trade Management & Account Dropdowns (`Issue 5`)
* **Problem**: The "Select Account" dropdown in the trade creation flow was empty due to zero initialized databases, and modals had low-contrast dark mode styles in light themes.
* **Solution**:
  - Seeded standard account types and active trading accounts via `seed_trading_accounts.js`.
  - Added user selection pre-validation to the dropdown (disables and prompts if no user is chosen; alerts if a user has no active accounts).
  - Redesigned all three modals (Create, Edit, Close Trades) into elegant, high-contrast, premium light-themed designs.

### 4. Market Analytics Screen Crash Resolution (`Issue 4`)
* **Problem**: Accessing the Analytics page threw a fatal TypeError crash (`Cannot read properties of undefined (reading 'includes')`) and turned the page completely white if feed items lacked optional currency properties.
* **Solution**: Added defensive validation checks (`Array.isArray(item.relatedCurrency)`) inside both admin and client-facing analytic feeds, preventing any rendering crashes.

### 5. Client Information Edit Modal (`Issue 3`)
* **Problem**: The "Edit" client modal displayed a completely broken empty layout showing only the user's initial.
* **Solution**: Build complete edit form fields, state mapping, and submit handlers in `AdminUserManagement.jsx` and added the lastName field editing on the backend.

### 6. Client Status Redirections & Save Endpoint (`Issue 1 & 2`)
* **Problem**: Clicking status dropdowns or row checkboxes incorrectly bubbled up click events, triggering parent row redirections. Furthermore, changing status threw 404 errors.
* **Solution**:
  - Injected `e.stopPropagation()` into list action toggles.
  - Created the missing backend endpoint (`PUT /api/admin/users/:id/status`) to successfully save active status states.

### 7. Active Master Traders Actions & View Profile Modal
* **Problem**: Buttons in the Master Traders registry under the "Actions" column were completely non-functional.
* **Solution**:
  - Built a stunning profile detail card modal (`handleViewMaster`) in `AdminCopyTrade.jsx` showing followers, stats, and rule configs.
  - Wired a permanent `handleDeleteMaster` button (red `Trash2` icon) mapped directly to a new transactional backend endpoint (`DELETE /api/copy/admin/delete/:id`) which safely stops and documents all connected copy relations before purging.
  - Transformed the original suspend/delete conflict into dedicated suspend (orange `X` icon) and delete buttons.

### 8. Announcement Blank Screen & Session Expiry Resolution
* **Problem**: Clicking "Announcement Management" loaded a blank white screen, followed shortly by a forced admin logout.
* **Solution**:
  - Refactored `SessionMonitor` in `App.jsx` to be context-aware, checking `adminToken` when on `/admin/...` paths and `token` on user paths. This prevents expired client session tokens from forcefully terminating active administrator sessions.
  - Added defensive `Array.isArray(res.data)` verification in `Admin_Announcement.jsx`'s fetch hooks to ensure strict type compatibility and prevent type-mismatch render failures.

---

## 🛠️ Tech Stack
* **Frontend**: React, Vite, TailwindCSS, Lucide-Icons, Lightweight-Charts.
* **Backend**: Node.js, Express, MongoDB (Mongoose), Socket.io, Redis.

---

## ⚙️ Setup & Installation

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables in `.env`:
   ```env
   PORT=5002
   MONGODB_URI=mongodb://127.0.0.1:27017/hcfinvest
   JWT_SECRET=hcfinvest_jwt_secret_key_2025
   NODE_ENV=development
   ENABLE_LIVE_PERSIST=false
   ENABLE_PERIODIC_HISTORY_SYNC=false
   ```
4. Seed the database (highly recommended for local development):
   ```bash
   node scratch/seed_trading_accounts.js
   node scratch/seed_trades.js
   ```
5. Start the backend:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Access the administrative panel at `http://localhost:5173/admin`.
