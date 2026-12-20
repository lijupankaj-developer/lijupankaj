# Liju Pankaj — Portfolio CMS

Full-stack professional portfolio for Liju Pankaj, Creative Technologist & AI Workflow Specialist in Dubai. The public site is driven by an atomic published snapshot; all draft content, project media and administrative operations stay behind Supabase Auth, PostgreSQL Row Level Security and server-side authorization.

Last updated: 20 December 2026 (Asia/Dubai)

The full-stack release is live at [lijupankaj.com](https://lijupankaj.com/) and deployed through Coolify from `cms-preview`. Hostinger DNS now sends the production domain to the Coolify ingress service. The previous GitHub Pages release and `safety/pre-cms-2026-08-26` branch remain available only as rollback checkpoints.

## What is included

- Responsive portfolio with individual, server-rendered case studies and an AI workflows page
- Nine published project case studies with verified, project-specific media
- Four approved project records retained as private drafts until matching public-safe artwork is ready
- Neutral “Image coming soon” state when a project has no assigned media
- Structured editors for hero, profile, expertise, technical skills, experience, capabilities, innovation, education, languages, contact, navigation, footer and files
- Portfolio/category CRUD, duplication, draft/publish state, feature flag and drag ordering
- Private media library with magic-byte validation, sanitized SVG, size limits, SHA-256 duplicate prevention and WebP variants
- Project-specific image assignment, cover selection, captions, alt text, focal points, ordering, replacement and safe deletion checks
- Curated theme tokens, responsive size limits, selected-font loading, live preview, draft save and confirmed reset
- Administrator-only login, logout and password recovery; public registration is disabled
- Atomic publication history, public read-only snapshot and persistent last-published file fallback
- Motion preferences respected with `prefers-reduced-motion` support
- Light, dark and system themes (dark applies to the public site only), mobile menu
- Header reading-progress indicator, SEO metadata, structured data, sitemap and robots configuration
- Multi-stage non-root Docker image, automatic migrations and health endpoint

## Stack

- Next.js 16 / React 19 / TypeScript
- Supabase Auth, PostgreSQL and private Storage
- Zod, Sharp, file-type and sanitize-html
- Docker standalone deployment on the private application VM, managed by Coolify
- Hetzner ingress bridge for public HTTPS routing to the private application network

## Local setup

Requirements: Node 22+, Docker Desktop and Supabase CLI.

```bash
npm ci
supabase start
cp .env.example .env.local
npm run migrate
npm run admin:provision
npm run dev
```

Use the local URL and keys printed by `supabase status -o env` in `.env.local`. The local ports are defined in `supabase/config.toml`; the app runs at `http://127.0.0.1:3100`.

The provisioner creates or approves only `CMS_ADMIN_EMAIL` and never prints its random bootstrap password. Open `/admin/forgot-password` to set the password through email recovery.

## Verification

```bash
npm run lint
npm run typecheck
npm test
supabase test db
npm run build
docker build -t liju-portfolio-cms:preview .
```

## Deployment and operations

- [Deployment and DNS](docs/DEPLOYMENT.md)
- [Administrator guide](docs/ADMIN-GUIDE.md)
- [Backups, restore and rollback](docs/OPERATIONS.md)
- [Portfolio asset checklist](docs/ASSET-CHECKLIST.md)
- [Published portfolio and innovation register](portfolio_shortlist.md)

Production health is available at `GET https://lijupankaj.com/api/health`. Keep the safety branch, old Pages configuration and pre-cutover DNS values documented until a rollback is no longer operationally useful.

## December 2026 career portfolio

The homepage highlights availability for part-time and full-time roles in creative technology and AI workflows. Published projects have shareable pages at `/work/[slug]`. The `/ai-workflows` page presents public descriptions and contributions for the existing internal tools. The apps themselves still require internal access. The sitemap follows section visibility and includes published project images. The public résumé download stays removed.

The public snapshot and CMS editor read the same `careerProfile` upgrade in `src/content/defaults.ts`. It refreshes matching November copy and keeps existing technical skills, media, experience, contact details, custom fields and projects. The editor persists profile version 2 on its next save. No SQL migration or bulk draft publication is needed. To change availability, edit the hero and contact eyebrows, then review the search description in `src/lib/seo.ts`. The old published palette upgrades only on an exact match. The portrait clip is specific to media 63, with a regular circular crop for other media. Refresh the static social card in `public/` when replacing the portrait or changing roles.

## November 2026 repositioning (historical)

The November release presented Liju Pankaj as an IT & Creative Technology Leader while keeping all design work. New CMS sections (Expertise, Technical skills), three hero buttons and a contact eyebrow have safe defaults, so older published snapshots keep working. The wording itself lives in the CMS: `scripts/cms-profile-2026-11.mjs` writes it to the **private draft** only (dry run by default, `--apply` to write) and regroups portfolio categories without deleting anything; the owner then reviews `/admin` and publishes. Never mention or link Nebulix or any private business on this site.
