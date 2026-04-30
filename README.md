# SpiderSolutions demo

Production-ready demo for a Dutch local-service landing page:
Rotterdam Loodgieters Service.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase
- Resend
- Make.com webhook
- Zod validation

## Environment variables

Create the following variables locally and in Vercel:

```bash
NEXT_PUBLIC_SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
RESEND_API_KEY=
LEAD_FROM_EMAIL=
MAKE_WEBHOOK_URL=
LEAD_RECEIVER_EMAIL=
```

`LEAD_FROM_EMAIL` should be a sender on a verified Resend domain in production,
for example `Rotterdam Loodgieters Service <leads@yourdomain.nl>`. The default
`onboarding@resend.dev` sender is only suitable for testing and may not send to
arbitrary customer email addresses.

## Supabase table

The API route inserts leads into a `leads` table. A minimal schema:

```sql
create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null,
  postal_code text not null,
  service_type text not null,
  message text not null,
  source text not null
);
```

Use `SUPABASE_SERVICE_ROLE_KEY` only on the server or in Vercel environment
variables. Do not expose it in client code.

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run lint
npm run build
```
