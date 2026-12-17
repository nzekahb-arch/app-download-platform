# AppShelf — App Download Platform

A modern, scalable home for discovering and downloading Android apps. This repository starts with the public website foundation; the private admin workflow and APK publishing pipeline will be added in the next implementation phases.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS v4
- Lucide icons
- Supabase (planned: database and admin authentication)
- Cloudflare R2 (planned: APK and media storage)
- Vercel (planned: hosting)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Current scope

- Responsive public homepage
- Application directory with client-side search and category filters
- Dedicated application detail routes
- Accessible navigation and reusable app cards
- Starter app record for Yabo da Murna, marked as preparing for publication

The starter does not yet publish APK binaries or provide working admin uploads. Those require Supabase and object-storage configuration. Do not commit APK files, credentials, or production secrets to this repository.

## Planned next phases

1. Supabase schema, row-level security, and secure admin authentication.
2. Admin app and release management.
3. Private Cloudflare R2 upload flow with server-side APK validation and SHA-256 checksums.
4. Controlled download endpoint and analytics.
5. Production hardening, tests, SEO, and deployment.

See `docs/architecture.md` for the intended system design.
