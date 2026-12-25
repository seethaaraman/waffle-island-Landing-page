# Waffle Island — Deployment, Google Sheets & Email Notification Handoff Guide

This guide is for the person deploying the **Waffle Island Landing Page** and connecting the custom domain, Google Sheets lead storage, and Gmail notifications.

All frontend forms, validation, serverless API relaying, WhatsApp pre-fill links, and the Google Apps Script code are **already implemented in the repository**. No code changes are required—only setup and environment variables.

---

## Quick Architecture Overview

| Component | File in Repo | Purpose |
|---|---|---|
| **Events & Catering Form** | `src/components/pages/PageEvents.tsx` | Collects event enquiries (`#/events`) + optional WhatsApp handoff (`+91 96008 31634`) |
| **Franchise Form** | `src/components/pages/PageFranchise.tsx` | Collects 1-step franchise applications (`#/franchise`) + optional WhatsApp handoff |
| **Client Submission Helper** | `src/utils/submitLead.ts` | Posts leads to `/api/submit-lead` (with optional static fallback `VITE_LEAD_WEBHOOK_URL`) + enforces browser-side `2` submissions / 24h |
| **Serverless API Relay** | `api/submit-lead.ts` | Extracts visitor IP, enforces `2` submissions / IP / 24h, attaches `clientIp` & `LEAD_WEBHOOK_SECRET`, and forwards to Google Apps Script |
| **Google Apps Script Receiver** | `docs/google-apps-script-leads.gs` | Saves leads into **`Events`** & **`Franchise`** Sheet tabs, sends Gmail alerts, and stores persistent `2/IP/24h` limits |
| **Tech Stack** | `package.json`, `vite.config.ts` | React 19, TypeScript, Vite (`npm run build` → `dist/`) |

---

## Part 1: Set Up Google Sheets & Gmail Notifications (~5 Minutes)

> **Important:** Sign into the **Google / Gmail account** that should own the spreadsheet and send lead notification emails (for example, the client's official Gmail). Free Gmail Apps Script accounts allow up to **100 automated emails/day**.

### Step 1 — Create the Spreadsheet
1. Go to [sheets.google.com](https://sheets.google.com) and create a **Blank spreadsheet**.
2. Rename the spreadsheet to **`Waffle Island Leads`**.
3. From the top menu, open **Extensions → Apps Script**.

### Step 2 — Paste & Configure the Script
1. Delete any placeholder `function myFunction() {}` code in the editor.
2. Copy the **entire contents** of [`docs/google-apps-script-leads.gs`](./docs/google-apps-script-leads.gs) and paste it into the Apps Script editor.
3. Update these **2 lines near the top** (`lines 17–18`):
   ```javascript
   const NOTIFY_EMAIL = 'client-email@gmail.com'; // Email address to receive lead alerts (leave '' to disable emails)
   const WEBHOOK_SECRET = 'choose-a-long-random-secret'; // Must match LEAD_WEBHOOK_SECRET in your hosting env vars
   ```
   - Multiple recipients? Comma-separate them inside the quotes, e.g. `'owner@gmail.com, manager@gmail.com'`.
   - For Franchise alerts, **Reply-To** is automatically set to the applicant's submitted email address.
4. Press **Ctrl + S** (or Cmd + S) to save the Apps Script project.

### Step 3 — Deploy as a Web App
1. Click **Deploy → New deployment** (top-right button).
2. Click the gear icon ⚙️ next to **Select type** → choose **Web app**.
3. Configure exactly as follows:
   - **Description:** `Waffle Island Leads Webhook v1`
   - **Execute as:** `Me` *(your Google account)*
   - **Who has access:** `Anyone` *(required so the website server can POST leads)*
4. Click **Deploy** → **Authorize access** → select the same Google account.
   - If Google shows *"Google hasn't verified this app"*, click **Advanced → Go to ... (unsafe) → Allow** (this is your own private script inside your own Google account).
5. Copy the generated **Web app URL** — it looks like:
   ```text
   https://script.google.com/macros/s/AKfycb.../exec
   ```

### Step 4 — Verify the Webhook URL Directly
Open the copied `/exec` URL in any browser tab. You should immediately see:
```json
{"status":"Waffle Island Lead Webhook active"}
```

> **Note for Future Script Edits:** If you ever change `NOTIFY_EMAIL` or `WEBHOOK_SECRET` inside Google Apps Script later, you **must** publish a new version for changes to go live:
> **Deploy → Manage deployments → Edit (pencil icon) → Version: New version → Deploy**. (Doing this keeps the same `/exec` URL so you don't have to change hosting environment variables.)

---

## Part 2: Deploy the Website & Connect Domain

### Option A — Vercel (Recommended)
Vercel automatically detects Vite for the frontend **and** deploys `api/submit-lead.ts` as a serverless API route so your Apps Script URL, secret, and real IP rate limiting stay completely hidden on the server.

1. Import the GitHub repository into **Vercel**.
2. Keep the default **Vite** build settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Go to **Project Settings → Environment Variables** and add:

   | Variable Name | Value | Required? |
   |---|---|---|
   | `LEAD_WEBHOOK_URL` | Your copied Google Apps Script `/exec` URL | **Yes** |
   | `LEAD_WEBHOOK_SECRET` | Exact same string as `WEBHOOK_SECRET` in Apps Script | **Yes** *(if `WEBHOOK_SECRET` is set)* |
   | `VITE_GOOGLE_MAPS_API_KEY` | Optional Google Maps Places API (New) key | **No** *(Community page works at ₹0 cost without it)* |

4. Trigger a **Redeploy** so the environment variables are applied.
5. Connect the custom domain under **Project Settings → Domains** and add the DNS records (`A` / `CNAME`) shown by Vercel at your domain registrar.

---

### Option B — Hosting on Render or Node Server vs Pure Static Hosting
Because `api/submit-lead.ts` is a Node serverless handler (not run by plain static HTML buckets):

1. **If hosting as a Node Web Service (e.g., Render Web Service):**
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npx vite preview --host 0.0.0.0 --port $PORT` *(The custom `localLeadApiPlugin` in `vite.config.ts` mounts `/api/submit-lead` automatically on `vite preview` as well.)*
   - Set **`LEAD_WEBHOOK_URL`** and **`LEAD_WEBHOOK_SECRET`** in the platform's Environment Variables.
2. **If hosting strictly on Static-Only Hosting (no `/api/submit-lead` route):**
   - `/api/submit-lead` will return `404`/`405`, and `src/utils/submitLead.ts` will automatically fall back to `VITE_LEAD_WEBHOOK_URL` directly from the browser.
   - If you must use static-only hosting:
     - Leave `WEBHOOK_SECRET = ''` in `docs/google-apps-script-leads.gs` (browser fallback cannot attach a hidden server secret).
     - Set `VITE_LEAD_WEBHOOK_URL` to your `/exec` URL before running `npm run build`.
     - Note: Client-side `2` submissions / 24h (`localStorage`) still works, but server-side IP rate limiting requires `/api/submit-lead` (Option A or Node Web Service).

---

## Part 3: Sheet Tabs & Columns Created Automatically

When the first submission arrives for each form, the Apps Script automatically creates the tab, writes bold frozen column headers, and appends rows with **IST (`Asia/Kolkata`)** timestamps.

### 1. `Events` Tab (8 Columns)
`Timestamp (IST)` | `Full Name` | `Contact Number` | `Event Date` | `Location / City` | `Event Type` | `Comments & Guest Count` | `Source URL`

### 2. `Franchise` Tab (8 Columns)
`Timestamp (IST)` | `Full Name` | `Mobile Number` | `Email Address` | `City` | `State` | `Preferred Franchise Location` | `Source URL`

> Phone numbers like `+91 98765 43210` are automatically prefixed with an apostrophe (`'`) inside Apps Script (`safeCellForSheet_`) so Google Sheets stores them as plain text instead of `#ERROR!` formulas.

---

## Part 4: Post-Deployment Go-Live Checklist

After connecting the domain and environment variables, run these 5 quick checks on the live domain:

1. **Events Enquiry Test (`https://yourdomain.com/#/events`):**
   - Confirm past dates cannot be selected.
   - Submit 1 real enquiry → confirm a row appears in the **`Events`** tab and 1 email arrives at `NOTIFY_EMAIL`.
2. **Franchise Enquiry Test (`https://yourdomain.com/#/franchise`):**
   - Try submitting with unchecked Terms checkbox → confirm the terms validation warning appears.
   - Fill all 6 fields, accept Terms, and submit → confirm a row appears in the **`Franchise`** tab and 1 email arrives at `NOTIFY_EMAIL` (and clicking **Reply** in Gmail addresses the applicant).
3. **WhatsApp Handoff Test:**
   - Click **Send on WhatsApp** on the confirmation screen → verify it opens `wa.me/919600831634` pre-filled with the enquiry summary.
4. **Rate Limit Verification (`2` Submissions / IP / 24h):**
   - After 2 successful enquiries from the same IP/device, open an Incognito window and try a 3rd submission → confirm the `Limit reached` alert appears and no 3rd row/email is created.
5. **Hero Video & Menu Assets Check (`https://yourdomain.com/#/` & `#/menu`):**
   - Confirm the hero chocolate-pour video plays smoothly on load and all 85 menu items display images on `#/menu`.

---

## Troubleshooting

| Symptom | Cause & Fix |
|---|---|
| `Unauthorized webhook request.` | `WEBHOOK_SECRET` in Google Apps Script does not exactly match `LEAD_WEBHOOK_SECRET` in hosting env vars (or `LEAD_WEBHOOK_SECRET` is blank). Update one to match, redeploy a **New version** in Apps Script if edited there, and redeploy the host. |
| Confirmation says *"Preview mode: add VITE_LEAD_WEBHOOK_URL..."* | Neither `LEAD_WEBHOOK_URL` nor `VITE_LEAD_WEBHOOK_URL` is configured on the live host. Add `LEAD_WEBHOOK_URL` + `LEAD_WEBHOOK_SECRET` in hosting env vars and redeploy. |
| Rows appear in Google Sheet, but no emails arrive | Check `NOTIFY_EMAIL` spelling in Apps Script, check Gmail Spam/Promotions, verify you created a **New version** deployment after editing `NOTIFY_EMAIL`, or check whether the Gmail account hit the 100 emails/day free quota. |
| Old/extra columns appear in `Franchise` tab | If an older test tab named `Franchise` already existed in the Sheet, rename or delete that old tab so Apps Script recreates it cleanly with the current 8-column header row. |
| `.env` security note | Never commit `.env` to Git (it is already listed in `.gitignore`). Keep live `LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET` in the hosting dashboard's Environment Variables. |
