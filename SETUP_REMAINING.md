# What’s done and what you still need to do

## Done for you

- **`.env.local`** was created in your project root with:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_APP_URL`
  - Placeholders for Stripe (ok to leave for now)

You only need to add one value (see below).

---

## 1. Add your Supabase service role key (1 minute)

1. Open **`.env.local`** in your project root.
2. In Supabase: **Settings → API** → tab **“Legacy anon, service_role API keys”**.
3. Find **“service_role secret”** → click **Reveal** → **Copy**.
4. In `.env.local`, replace this line:
   ```env
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```
   with your real key (paste after the `=`), then save.

---

## 2. Run the database migration in Supabase (2 minutes)

1. In your project, open **`supabase/migrations/001_initial_schema.sql`**.
2. Select all (Cmd+A) and copy (Cmd+C).
3. In Supabase: left sidebar → **SQL Editor** → **New query**.
4. Paste the full SQL and click **Run**.
5. Wait until you see “Success” (or similar).

---

## 3. Set Auth redirect URL in Supabase (1 minute)

1. In Supabase: **Authentication** → **URL Configuration**.
2. **Site URL:** set to `http://localhost:3000`.
3. **Redirect URLs:** add `http://localhost:3000/api/auth/callback`.
4. Save.

---

## 4. Install and run the app (on your Mac)

In Terminal (from your project folder):

```bash
cd /Users/jordanhuang/UNIMRKT
npm install
npm run dev
```

Then open **http://localhost:3000** in your browser and try **Sign up** / **Sign in**.
