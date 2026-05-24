# AVO Portfolio

A dark-themed single-page portfolio site for a Web3 ambassador, built with Next.js and Sanity CMS. Features the AVO avocado mascot in the hero, sections for About / Experience / Projects / Gallery / Contacts, and a built-in admin panel at `/studio`.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** for styling
- **Sanity v5** (CMS) embedded at `/studio`
- Hosted on **Vercel**

## Local development

```bash
npm install
cp .env.local.example .env.local
# edit .env.local and set NEXT_PUBLIC_SANITY_PROJECT_ID
npm run dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/studio

If `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set, the site renders with placeholder content so the layout is still visible during setup.

## Environment variables

| Name | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Yes (in production) | Project ID from https://www.sanity.io/manage |
| `NEXT_PUBLIC_SANITY_DATASET` | No | Defaults to `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | No | Defaults to `2024-10-01` |

## Editing content

1. Open `https://<your-domain>/studio` (or `http://localhost:3000/studio` locally).
2. Log in with Google / GitHub / email — Sanity will let you in as long as you've been added to the project.
3. Edit any section. Click **Publish** to save.
4. The public site revalidates every 60 seconds, so changes appear within ~1 minute.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
