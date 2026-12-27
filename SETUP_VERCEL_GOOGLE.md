# Connecting Mark Man Tailors to Vercel, Google Sheets & Real-Time Google Calendar (₹0)

This guide covers:
1. Setting up your **demo** on **your own Gmail + Vercel**.
2. Later **transferring ownership** cleanly to **Mahesh Gupta** in ~3 minutes.

---

## Step 1: Set Up Google Sheet + Calendar Sync (3 Minutes)

1. Sign in to your Google account and create a new **Google Sheet** at [sheets.new](https://sheets.new).
   - Name it: `Mark Man Tailors — Atelier Requests`.
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs` and paste the entire contents of [`google-apps-script/Code.gs`](./google-apps-script/Code.gs).
4. Click **Save** (Ctrl+S), then click **Run → `doGet`** once (or **Deploy**) to authorize permissions when Google prompts:
   - Click **Review permissions → Choose your Google account → Advanced → Go to Untitled project (unsafe) → Allow** (this grants *your own* script permission to read/create events on *your* Google Calendar, write to *your* Sheet, save images to *your* Drive, and email *you*).
5. Click **Deploy → New deployment**:
   - **Select type:** `Web app`
   - **Description:** `Mark Man Tailors Booking Sync`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
   - Click **Deploy** and copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).
   - *(Optional for automatic Google Meet links on Video Consultations: in the Apps Script editor left sidebar, click **Services + → Google Calendar API → Add**.)*
   - *(Updating `Code.gs` later? Paste the new code, save, and choose **Deploy → Manage deployments → Edit → Version: New version → Deploy** so your `/exec` URL stays identical without changing Vercel.)*

---

## Step 2: Deploy to Vercel & Connect the Webhook (2 Minutes)

1. Sign in to [vercel.com](https://vercel.com) with your GitHub account (`prateekoke`).
2. Click **Add New… → Project**, import **`prateekoke/Mark_man_tailors`**.
3. Expand **Environment Variables** and add:
   - **Name:** `VITE_ATELIER_WEBHOOK_URL`
   - **Value:** *(paste your Google Apps Script Web App URL)*
4. Click **Deploy**.
   - Within ~30 seconds your site will be live at `https://mark-man-tailors.vercel.app` (or your assigned Vercel URL).
5. *(Optional — Website Analytics & Search Console):*
   - In your **Vercel Project Dashboard**, open the **Analytics** tab → click **Enable**, and open **Speed Insights** → click **Enable**.
   - Create a free **Google Analytics 4** Web stream at [analytics.google.com](https://analytics.google.com) for your live URL, copy the `G-XXXXXXXXXX` Measurement ID, add it in Vercel **Settings → Environment Variables** as `VITE_GA_MEASUREMENT_ID`, and **Redeploy**.
6. **Test live:**
   - Open the site, book a fitting slot (e.g., `04:30 PM`), and confirm.
   - Check your **Google Calendar** (the event appears automatically), your **Google Sheet** (row logged in `All Requests`), and **Gmail** (email alert received).
   - Reload the website and select that same date—`04:30 PM` now appears **Booked** and locked so no second client can clash!

*(Optional PC Sync: Install **Google Drive for Desktop** on Windows so the Sheet and `Mark Man Tailors — Design References` folder stay synced in File Explorer.)*

---

## Step 3: Later — Transferring Ownership to Mahesh Gupta

When handing the project over to **Mahesh Gupta**:

1. Share your Google Sheet with Mahesh Gupta's Gmail (`Viewer` or `Editor`).
2. Signed in as Mahesh Gupta's Gmail, open the Sheet and click **File → Make a copy**.
   - This automatically copies both the **Sheet** and the **Apps Script**.
3. In his copy, open **Extensions → Apps Script → Deploy → New deployment** (`Web app`, Execute as: `Me`, Access: `Anyone`) and authorize on his Gmail.
   - Now all future bookings automatically go to **his** Google Calendar, **his** Google Sheet, **his** Google Drive, and **his** Gmail.
4. In Vercel (**Project Settings → Environment Variables**), edit `VITE_ATELIER_WEBHOOK_URL` to Mahesh Gupta's new Web App URL and click **Deployments → Redeploy**.
5. Optionally transfer the Vercel project + GitHub repo (`Settings → Danger Zone → Transfer`) or connect his custom domain (`markmantailors.in` / `.com`).
