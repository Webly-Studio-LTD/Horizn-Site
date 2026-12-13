# Horizn — Marketing Site

Dark, cinematic marketing site for Horizn, the iPhone app that turns everyday driving into an open-world game. Live at [www.horizn-app.com](https://www.horizn-app.com), deployed on Vercel.

This repository is a published copy of the website. The live site is built from Webly Studio's private Horizn repository, so this copy may lag behind it.

## Stack

- **Framework:** Next.js 16 (App Router, Turbopack, React 19.2)
- **Styling:** Tailwind CSS v4 (with `@theme` design tokens in `app/globals.css`)
- **Animations:** Framer Motion (parallax phones), CSS keyframes (speed lines, CTA pulse), IntersectionObserver (fade-up reveals)
- **Database:** Supabase (waitlist table)
- **Deploy:** Vercel

## Getting started

```bash
cp .env.example .env.local   # fill in your Supabase keys
npm install
npm run dev
```

## Environment variables

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_LAUNCH_DATE=     # optional ISO date, defaults to 30 days from build
```

## Supabase schema

```sql
CREATE TABLE waitlist (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  source TEXT DEFAULT 'website'
);

ALTER TABLE waitlist ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can join waitlist"
  ON waitlist FOR INSERT
  WITH CHECK (true);
```

## Pages

- `/` — landing page (hero, phone mockups, features, social proof, countdown, footer)
- `/api/waitlist` — `POST` to join, `GET` returns count
- `/privacy`, `/terms` — legal pages

## Scripts

- `npm run dev` — local dev (Turbopack)
- `npm run build` — production build
- `npm run start` — start production server
- `npm run typecheck` — `tsc --noEmit`
