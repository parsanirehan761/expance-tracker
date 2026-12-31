# Finova

Finova is a responsive personal-finance SaaS starter built with Next.js, Tailwind CSS, shadcn-style UI primitives, and Motion.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

Fill in `.env.local` before using authentication or finance features:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (protected by RLS) |
| `OPENAI_API_KEY` | Server-only key for opt-in AI insights |
| `OPENAI_MODEL` | Optional model override; defaults to `gpt-4o-mini` |

Never put a Supabase service-role key in a `NEXT_PUBLIC_` variable or commit secrets.

## Supabase setup

1. Create a Supabase project and configure email/password authentication.
2. Add `http://localhost:3000/auth/callback` to the allowed redirect URLs. Add your production callback URL when deploying.
3. Apply the SQL files in `supabase/migrations` in timestamp order.
4. Restart Next.js after editing `.env.local`.
5. To grant an administrator, use the Supabase SQL editor as the project owner:

   ```sql
   update public.profiles set role = 'admin' where id = '<trusted-user-uuid>';
   ```

The schema enables row-level security on every user-data table. Users can access only their own records. Admins can see account totals but cannot read another user's financial records. The service-role key is not used by the application.

## Features and integration boundaries

- Email/password sign-up and sign-in use Supabase Auth and email confirmation.
- Transactions, budgets, savings goals, and recurring subscriptions use authenticated, validated API routes backed by Supabase.
- All transaction, budget, goal, and recurring-subscription amounts are stored and displayed in Indian rupees (INR). Existing numeric values are labeled INR without exchange-rate conversion.
- Reports are computed from saved records; no sample financial amounts are presented as live account data.
- Receipt OCR runs in the browser. The selected image is not uploaded; Tesseract may fetch its English model from its configured CDN. Review extracted values before saving.
- AI insights require an explicit per-request consent and send only aggregated totals for allow-listed categories to the server-side OpenAI API. The API request uses `store: false` and is limited to 10 requests per user per day by the database.
- The pricing page is informational only. Paid plan checkout and bank-account aggregation are not connected in this starter.
- Light and dark themes are available through the theme control.

## Validate

```bash
npm run build
npm audit
```

Live Supabase database/auth operations and OpenAI responses require credentials and a configured project; these external services cannot be validated by a local build alone.
