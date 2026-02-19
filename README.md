# UNIMRKT – Student Marketplace

A production-ready Next.js 14 student marketplace where verified university students can buy and sell textbooks, tech, hobby items, and more.

## Stack

- **Next.js 14** (App Router, TypeScript)
- **Supabase** (Auth, Database, Storage)
- **Stripe** (Payments)
- **Tailwind CSS**
- **Zustand** (state), **react-hot-toast** (notifications), **lucide-react** (icons)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy the example env file and fill in your keys:

```bash
cp .env.local.example .env.local
```

Required:

- `NEXT_PUBLIC_SUPABASE_URL` – Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` – Supabase anon key
- `SUPABASE_SERVICE_ROLE_KEY` – Supabase service role key (server only)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` – Stripe publishable key
- `STRIPE_SECRET_KEY` – Stripe secret key
- `STRIPE_WEBHOOK_SECRET` – Stripe webhook signing secret (for `/api/payments/webhook`)
- `NEXT_PUBLIC_APP_URL` – App URL (e.g. `http://localhost:3000`)

### 3. Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Run the initial migration:
   - In Supabase Dashboard: SQL Editor → paste contents of `supabase/migrations/001_initial_schema.sql` → Run.
   - Or use Supabase CLI: `supabase db push`.
3. In Authentication → URL Configuration, set Site URL and Redirect URLs to your `NEXT_PUBLIC_APP_URL` (e.g. `http://localhost:3000`) and add `http://localhost:3000/api/auth/callback` as a redirect URL.
4. (Optional) Create a Storage bucket named `listings` for listing images and attach RLS policies as needed.

### 4. Stripe

1. Create a Stripe account and get keys from the Dashboard.
2. For webhooks (payments): Stripe Dashboard → Developers → Webhooks → Add endpoint. URL: `https://your-domain.com/api/payments/webhook`. Event: `payment_intent.succeeded`. Copy the signing secret into `STRIPE_WEBHOOK_SECRET`. For local dev use Stripe CLI: `stripe listen --forward-to localhost:3000/api/payments/webhook`.

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

- `app/` – App Router pages and API routes
- `components/` – React components (layout, auth, listings, messages, profile, payments, ui)
- `lib/` – Supabase/Stripe clients, utils, hooks
- `types/` – TypeScript types
- `store/` – Zustand stores
- `supabase/migrations/` – SQL migrations

## Scripts

- `npm run dev` – Start dev server
- `npm run build` – Production build
- `npm run start` – Start production server
- `npm run lint` – Run ESLint
