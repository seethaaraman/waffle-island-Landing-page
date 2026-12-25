# Waffle Island — Your Google Sheets, Gmail Alerts & Testing Checklist

All website code (`Events` & `Franchise` forms, `/api/submit-lead` rate limiting, WhatsApp quick-send, and Apps Script) is already configured. Follow **only these 5 steps** to connect your Google Sheet, Gmail notifications, and live deployment.

---

## Step 1: Create Your Google Sheet
1. Open [Google Sheets](https://sheets.google.com) signed into the Gmail account where you want leads saved.
2. Click **Blank spreadsheet** and name it **`Waffle Island Leads`**.
3. In the top menu, click **Extensions → Apps Script**.

---

## Step 2: Paste & Configure the Script
1. Delete the starter `myFunction` code in the Apps Script editor.
2. Copy the entire contents of [`docs/google-apps-script-leads.gs`](./google-apps-script-leads.gs) and paste it into the editor.
3. Update these 2 lines near the top (`lines 17–18`):
   - **`NOTIFY_EMAIL`**: Put the single Gmail address where you want email notifications (e.g. `'yourname@gmail.com'`). Leave `''` if you only want Sheet rows without emails.
   - **`WEBHOOK_SECRET`**: Put any random secret string you invent (e.g. `'wi_pdy_secret_2026'`).
4. Press **Ctrl + S** to save.

> **Note:** If you ever change `NOTIFY_EMAIL` or `WEBHOOK_SECRET` later, click **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy** so the live URL uses your changes.

---

## Step 3: Deploy as a Web App
1. Click **Deploy → New deployment** (top right).
2. Next to *Select type*, click the gear icon ⚙️ → choose **Web app**.
3. Set:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Click **Deploy** → **Authorize access** → choose your Gmail account.
   - If Google shows *"Google hasn't verified this app"*, click **Advanced → Go to ... (unsafe) → Allow**.
5. Copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).

---

## Step 4: Add the 2 Values to Your Environment
- **For your live site (Vercel):**
  1. Go to **Vercel Project → Settings → Environment Variables**.
  2. Add:
     - `LEAD_WEBHOOK_URL` = *(your copied `/exec` URL)*
     - `LEAD_WEBHOOK_SECRET` = *(the exact same string you set in `WEBHOOK_SECRET`)*
  3. Trigger a **Redeploy**.
- **For testing locally on your PC:**
  1. Open `.env` in your project root (or copy `.env.example` to `.env`).
  2. Add those same two lines (`LEAD_WEBHOOK_URL` and `LEAD_WEBHOOK_SECRET`) and restart `npm run dev`.

---

## Step 5: Quick Verification
1. **Webhook check:** Paste your `/exec` URL into a browser tab. You should see:
   ```json
   {"status":"Waffle Island Lead Webhook active"}
   ```
2. **Events test:** Open `#/events`, fill and submit 1 enquiry → verify a new row appears in the **`Events`** tab of your Google Sheet and 1 email arrives in your Gmail.
3. **Franchise test:** Open `#/franchise`, fill the 6 required fields, check the consent box, and submit → verify a new row appears in the **`Franchise`** tab and 1 email arrives in your Gmail (clicking **Reply** addresses the applicant).
4. **WhatsApp check:** Click **`Send on WhatsApp`** on the confirmation card → verify WhatsApp opens to `+91 96008 31634` with the details pre-filled.
5. **2-per-IP limit test:** Clear browser `localStorage` (or open Incognito) on the same Wi-Fi/device and try submitting a **3rd** form → verify it blocks with the 2-per-IP limit message and does **not** add a 3rd row or email.
