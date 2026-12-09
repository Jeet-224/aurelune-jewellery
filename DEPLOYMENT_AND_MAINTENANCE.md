# AURÉLUNE — Deployment, Domain & Maintenance Guide

This guide walks you through **Phase 8 (Going Live)** and **Phase 9 (Ongoing Business Maintenance)** in simple, step-by-step English.

---

## Phase 8: Deploying Your Website Live (Vercel + Custom Domain)

### Step 1: Push Your Code to GitHub
1. Create a free account at `https://github.com` and create a **Private** repository named `aurelune-jewellery`.
2. Open your terminal in `d:\JEWELLERY` and run:
   ```powershell
   git add .
   git commit -m "Initial AURÉLUNE luxury e-commerce storefront"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/aurelune-jewellery.git
   git push -u origin main
   ```
   *(Your `.gitignore` automatically protects `.env.local` so secret keys are never uploaded.)*

### Step 2: Deploy to Vercel (Free HTTPS/SSL Included)
1. Go to `https://vercel.com` and sign in with your GitHub account.
2. Click **Add New → Project** and import `aurelune-jewellery`.
3. Before clicking **Deploy**, open **Environment Variables** and add all keys from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
   - `NEXT_PUBLIC_SITE_URL` (set to your live domain, e.g., `https://aurelune.com`)
4. Click **Deploy**. Vercel will build your site and give you a live HTTPS URL in ~2 minutes.

### Step 3: Connect Your Custom Domain
1. Purchase your domain (e.g., `aurelune.com` or `aurelune.ca`) from **Namecheap**, **Cloudflare**, or **GoDaddy**.
2. In Vercel: open your project → **Settings → Domains** → type your domain → click **Add**.
3. Vercel will show two DNS records (`A` record `76.76.21.21` and `CNAME` `cname.vercel-dns.com`). Copy those into your domain registrar's DNS settings.
4. Within 10–30 minutes, Vercel automatically issues your **SSL Certificate** (the secure `https://` padlock).

### Step 4: Enable Live Payments (After Testing in Test Mode)
- **Razorpay (India INR):** In Razorpay Dashboard → **Webhooks**, add `https://YOUR_DOMAIN/api/webhooks/razorpay` and copy the Webhook Secret into Vercel. Switch from **Test Mode** to **Live Mode** only after completing a test UPI/card purchase.
- **Stripe (Global USD):** In Stripe Dashboard → **Developers → Webhooks**, add `https://YOUR_DOMAIN/api/webhooks/stripe` listening to `checkout.session.completed` and copy the Signing Secret into Vercel.

---

## Phase 9: Ongoing Maintenance & Security Checklist

### Daily / Weekly Business Operations (No Coding Required)
- **Add / Edit Products & Prices:** Log into `https://YOUR_DOMAIN/admin` → **Products** tab.
- **Manage Stock:** Open **Admin → Inventory** to adjust quantities and check low-stock alerts (`≤ 5` units).
- **Fulfill Orders:** Open **Admin → Orders** to update status (`Processing → Shipped → Delivered`) and add courier tracking numbers.

### Monthly Maintenance Checklist
1. **Database Backups:** In **Supabase Dashboard → Database → Backups**, verify automatic daily backups are active (or export a manual SQL dump once a month).
2. **Monitor Database & Storage Usage:** Check **Supabase → Settings → Usage** to ensure you stay well within your plan limits.
3. **Security & Package Updates:** Once a month, run in `d:\JEWELLERY`:
   ```powershell
   npm outdated
   npm audit
   ```
   If critical security patches appear, run `npm update`, test `npm run build`, and `git push` to auto-deploy.
4. **Uptime & Error Monitoring:** Enable free uptime alerts (e.g., **UptimeRobot** pinging `https://YOUR_DOMAIN`) and check **Vercel → Logs** if a customer reports an issue.
5. **Renewals:** Keep auto-renewal enabled on your **Domain Registrar**, **Vercel**, and **Supabase** billing settings.

