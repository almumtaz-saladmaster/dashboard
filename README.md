# Al Mumtaz — Saladmaster Direct-Selling Dashboard

A premium, multi-user dashboard for the **Al Mumtaz** Saladmaster distributorship (Dubai).
Consultants track shows, set deliveries, rank, and commissions; Distributors see their
downline rollups; the Admin (the Saladmaster Dealer / Al Mumtaz office) runs operations.

> **Where Light & Excellence Rise.**

## Brand & design

- **Palette:** Graphite `#2A2D2F`, Ink `#16181A`, Al Mumtaz Green `#1AA84A` / Deep `#15893C`,
  Cream `#F4F2ED`, Slate `#6B7280`; semantic amber/green/red for pending/approved/rejected.
- **Type:** Clash Display & Satoshi (Fontshare), with Sora & Inter fallbacks. Tabular figures
  on all money and counts; money always shown as `AED 1,234.50`.
- **Logo:** the Al Mumtaz **"AE" mark** (graphite A peak + green E bars) ships as crisp inline
  vector (login, sidebar, favicon). For a pixel-perfect raster, drop the original at
  **`public/al_mumtaz_2.png`** — it's auto-detected and used in place of the vector.

## Roles

| Role (`app_role`) | Sees |
|---|---|
| **consultant** | Only their own data (covers Booking Partner → Senior Consultant ranks) |
| **distributor** | Own data **plus** their full downline rollup |
| **admin** | Everything; the only role that can approve, manage users, and change ranks/roles |

Rank (Saladmaster pin level) and role (app permission) are **separate** fields.

## Core rules

- **Approval workflow:** non-admin shows and deliveries are created `pending`. Only the admin
  approves/rejects (and can attach update notes). **Only approved items count** toward ranks,
  commissions, rollups, active status, and the Blast-off.
- **Commission = % of set value:** Business Associate 10%, Consultant 15%, Senior Consultant
  20%, Distributor 25% + a **5% override** on the value of every approved downline set. Users
  see **Earned / Available / Paid** and request payouts; the admin approves and marks paid.
- **Business Associate** accounts are temporary (30-day Blast-off window, `access_expires_at`);
  the admin promotes them to Consultant on completion. If the window lapses the account becomes
  **read-only** — earnings and Blast-off progress stay visible, but new shows/deliveries/payout
  requests are paused until an admin acts. **Booking Partner has no account** — it appears only
  as a "Referred by" name on a show.
- **Inactivity:** no approved show/delivery for 90 days → the member is flagged for the admin,
  who can deactivate it (one at a time, or **bulk "Deactivate N inactive"**). An `inactive`
  account stays visible (earnings + history) but is **read-only** — it cannot submit; a
  `disabled` account is blocked from logging in entirely. Reactivation restores full access.

> ### ⚠️ Customer data & consent
> The show form stores **confidential customer data** — mobile/WhatsApp, address, supplements,
> and **medical conditions**. It is protected by the same RLS (owning consultant, their
> distributor, and admin only) and never exposed further. **Obtain the guest's consent before
> storing health-related fields**, and follow UAE data-protection requirements.

## Tech stack

React + Vite + TypeScript · Tailwind CSS · Recharts · lucide-react · **Supabase**
(Postgres + Auth + RLS) · deploy on **Vercel**.

---

## Run locally

```bash
npm install
npm run dev
```

### Demo mode (no backend)

With no Supabase credentials set, the app runs in **demo mode**: the login screen has
"Explore a role" buttons for a seeded Admin, Distributor, and Consultant. All six demo
accounts share the password `Demo@1234`. Logged data persists in `localStorage`.

### Tests

```bash
npm test          # run the unit suite once (Vitest)
npm run test:watch
```

Covers the money math and the commission/rollup logic in `src/lib/` — commission as a
rounded percentage of set value, override, earned/available/paid balances, active-vs-inactive
(90-day) status, Blast-off progress, and org totals. Money is computed **float-safe**: every
line item is rounded to the fil and totals are summed in integer fils (see `src/lib/money.ts`),
so `0.15 × 21,243.83` and large sums never drift.

---

## Connect Supabase

> ### ✅ Already provisioned
> This repo is **live** against the Supabase project `isdfkrgdipmfjwbbmfjm`
> (`https://isdfkrgdipmfjwbbmfjm.supabase.co`). Migrations 0001–0006 are applied, both
> edge functions are deployed, the product catalog is seeded, the security advisor is
> clean of anon exposure, and `.env` is set — so `npm run dev` runs against the real DB.
> An office admin exists: **`admin@almumtaz.demo` / `Demo@1234`**.
>
> **A few one-time auth settings still need you in the Supabase dashboard:**
> - **Auth → URL Configuration:** add `http://localhost:5173` and your Vercel domain to
>   Site URL + Redirect URLs (so password-reset / confirmation links return to the app).
> - **Auth → Providers → Email:** decide whether to keep "Confirm email" on. Admin-created
>   users skip confirmation; self sign-ups need it unless you turn it off.
> - **Emails:** set the `RESEND_API_KEY` (and `NOTIFY_FROM`) function secret to turn on
>   approval/rejection emails — until then `send-notification` safely no-ops.
> - **Demo team:** run `npm run seed` with your service-role key, or just add users from the
>   admin console.

The steps below are for setting this up from scratch on a new project.

1. **Schema.** Apply `supabase/migrations/*.sql` in order — see
   [`supabase/README.md`](supabase/README.md). Creates `profiles`, `shows`, `deliveries`,
   `commission_requests`, the `get_downline()` hierarchy, role helpers, and RLS policies.

2. **Edge functions.** Two server-side functions (service role / API keys never reach the
   browser):

   ```bash
   # Admin user create / delete / disable (uses the service role key)
   supabase functions deploy admin-users
   supabase secrets set SUPABASE_SERVICE_ROLE_KEY=...

   # Approval / rejection emails (uses Resend — swap for any provider)
   supabase functions deploy send-notification
   supabase secrets set RESEND_API_KEY=re_xxx NOTIFY_FROM="Al Mumtaz <noreply@yourdomain.com>"
   ```

   When the admin approves or rejects a show/delivery or processes a commission request (incl.
   **marked paid**, with the payout amount), the affected consultant is emailed. Rejections
   include the admin's reason, shown to the consultant in their submissions list. In demo mode
   emails are logged to the browser console instead of sent.

   Every user also has an **in-app notification bell** in the header: non-admins see their
   reviewed items (approved / rejected / paid) with unread tracking; admins see pending items
   awaiting review, and clicking one jumps to the approval queues. This is derived from existing
   data — no extra table — so it works in both demo and Supabase modes.

3. **Env vars.** Copy `.env.example` → `.env`:

   ```ini
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

   The anon key is safe in the browser — RLS protects every table. The **service role key is
   never used on the client**; only the edge function and the seed script use it.

4. **First admin.** After signing up the office account, run the snippet in
   `supabase/README.md` to set its `app_role = 'admin'`.

### Seed the demo team (real project)

```bash
# .env must contain VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY
npm run seed
```

Creates the connected demo team (Imran → Sara → Ahmed → Maria → John → Lena, password
`Demo@1234`) with approved + pending activity and commission requests across states, so the
dashboards and admin queues are populated. **Demo-only — remove before launch.**

---

## Deploy to Vercel

1. Push to GitHub, **Import Project** (auto-detected via [`vercel.json`](vercel.json)).
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in **Settings → Environment Variables**.
3. Add your `https://<app>.vercel.app` domain to Supabase **Auth → URL Configuration**.
4. Deploy (build `npm run build`, output `dist`).

---

## Editing program data

Every published figure (ranks, commissions, set values, the Bonus Challenge, Distributor /
SSBP / Club 55 / Travel models) lives in **[`src/data/program.ts`](src/data/program.ts)**.

## Project structure

```
src/
  data/        program.ts (constants) · repo.ts (interface) · supabaseRepo / demoRepo / getRepo
               demoData.ts · useDashboardData.ts
  lib/         types.ts · stats.ts (approved-only + commission balances) · supabase.ts
  auth/        AuthProvider · AuthScreen · Onboarding
  components/  Logo · AppShell (sidebar) · ui/ (StatusPill, Money, Progress, …)
  dashboard/   Dashboard (shell) · ProgressPanel · LogActivity · Submissions · CommissionsPanel
               TeamPanel · admin/ (AdminOverview, ApprovalQueues, UserManagement, TeamTree)
  sections/    retained consultant content (ladder, calculator, bonus, projections, journey, overview)
supabase/
  migrations/  0001 enums+profiles · 0002 tables · 0003 helpers · 0004 RLS
  functions/   admin-users (edge function)
scripts/seed.mjs
```

## Swapping the backend

The app talks to one interface — [`src/data/repo.ts`](src/data/repo.ts). Implement `Repo` and
return it from [`getRepo.ts`](src/data/getRepo.ts); no components change.

---

*Al Mumtaz · Saladmaster — Where Light & Excellence Rise.*
