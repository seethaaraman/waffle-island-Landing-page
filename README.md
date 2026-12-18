# Waffle Island — Landing Page

Official brand & menu discovery website for **Waffle Island (Puducherry)** built with React, TypeScript, Vite, and Tailwind CSS.

## Pages & Features

- **Home (`#/`)**: Full-bleed video hero banner, 4 Best Sellers showcase, and interactive Signature Spotlight carousel.
- **Menu (`#/menu`)**: Discovery-only catalog of all **85 menu creations** (Waffles, Mini Pancakes, Waffle Sundaes, Warm Brownies, Milkshakes & Thickshakes, Mojitos & Coolers, Tater Tots, and Waffle Cakes) with category tabs, batter/style sub-filters, and live search.
- **Craft Waffle (`#/craft`)**: Interactive 3-step waffle builder (`Classic Waffle`, `Chocolate Base`, `Red Velvet`, `Activated Charcoal`, 6 spreads/drizzles, and 8 counter toppings) with layered studio PNG food overlays.
- **Outlets (`#/outlets`)**: All **4 Puducherry outlets**:
  1. **Kirumampakkam / MGMC (ECR)** — `102-B, Kamala Murugalan Avenue, ECR, Kirumampakkam, Puducherry - 607402`
  2. **Mission Street Outlet** — `Mission Street, Heritage Town, Puducherry`
  3. **Beach Outlet** — `Near Promenade Beach, White Town, Puducherry`
  4. **Kottakuppam Outlet** — `East Coast Road (ECR), Kottakuppam, Puducherry`
- **Community (`#/community`)**: One-time **Waffle vs Mini Pancakes Poll**, real customer **Google Reviews** with per-outlet Google Maps review redirect buttons, and `@waffleislandpdy` highlights.

---

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Google Reviews Setup (`VITE_GOOGLE_MAPS_API_KEY`)

By default (with no API key configured), the Community page renders verified static customer reviews (`STATIC_GOOGLE_REVIEWS` in `src/data/waffleData.ts`) and direct **View Google Reviews →** redirect buttons for all 4 outlets at **₹0 / $0 cost**.

If you want to fetch live Google reviews directly via Google Places API (New):

1. **Choose a key option:**
   - **Testing / Prototyping (Free, no card):** Generate a [Maps Demo Key](https://mapsplatform.google.com/maps-demo-key?utm_campaign=gmp_git_agentskills_v1) *(daily limit, not for production)*.
   - **Live Website (Google Cloud Console):** Enable **Maps JavaScript API** and **Places API (New)** in [Google Cloud Console](https://console.cloud.google.com/google/maps-apis/credentials?utm_campaign=gmp_git_agentskills_v1), then create an API key.
2. **Protect against unexpected billing:**
   - Under **Credentials**, restrict the key by **HTTP referrers** (your live domain + `http://localhost:*`) and restrict APIs to only **Maps JavaScript API** and **Places API (New)**.
   - Under **APIs & Services → Places API (New) → Quotas**, set **Requests per day** to **`30`** (`~900/month`, staying under the **1,000 free monthly Enterprise calls** cap).
   - Set a **$1 Budget Alert** under **Billing → Budgets & alerts**.
   - Client code in `src/components/GoogleReviewsSection.tsx` also caches results in `sessionStorage` and caps requests to 4 calls per browser session, falling back automatically to direct Google Maps links if any quota is reached.
3. **Add `.env`:** Copy `.env.example` to `.env` (never commit `.env`):
   ```env
   VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
   ```

---

## Connecting the Community Poll to ERP / Billing Database (UAT → Prod Aiven)

To store **shared real vote totals across all visitors** instead of browser-local counts (`localStorage`), connect the landing page through **`waffleisland-server`** (never connect frontend React directly to MySQL):

### Planned Architecture

1. **Backend Endpoints (`waffleisland-server`):**
   - `GET /api/public/poll` — returns `{ waffleVotes, pancakeVotes }` from MySQL.
   - `POST /api/public/poll/vote` — accepts `{ choice: 'waffle' | 'pancake', voterToken }`, validates input, applies IP rate limiting, and records 1 vote per `voterToken`.
2. **Isolated Database Table (`autoEnsureSchema()`):**
   - Add table `public_dessert_poll` (`id`, `choice ENUM('waffle','pancake')`, `voter_token VARCHAR(64) UNIQUE`, `ip_hash VARCHAR(64)`, `created_at`).
   - Completely isolated from ERP, stock, and billing tables.
   - Automatically created in whichever database `waffleisland-server` boots against (UAT MySQL now, and Prod Aiven MySQL later via `.env` `DB_HOST`, `DB_NAME`, `DB_SSL`, `DB_CA_CERT`).
3. **CORS & Environment Configuration:**
   - Add the landing page URL (e.g., `http://localhost:5174` / production domain) to `CORS_ORIGINS` in `waffleisland-server/.env`.
   - Set `VITE_API_BASE_URL` in the landing page `.env` (pointing to your UAT backend URL first, then switching to your Prod backend URL when moving to the Aiven Prod DB).
