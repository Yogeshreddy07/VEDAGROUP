# Veda Group local website

Next.js App Router, TypeScript, Tailwind CSS and locally hosted Manrope. Public content is structured in `lib/content.ts`; shared design components live in `components/`. The developer brief remains untouched.

## Run locally

Requires Node.js 20.9 or later; built and checked with Node 22.23.3.

```powershell
npm ci
npm run dev
```

Open http://127.0.0.1:3847. Production preview: `npm run build`, then `npm run start`.

## Validation

```powershell
npm test
npm run typecheck
npm run build
npx playwright install chromium firefox webkit
node scripts/qa.mjs
```

Run browser QA against a fresh production preview. Local rate limiting allows five attempts per ten minutes; restarting the server clears only the local test limiter. QA intentionally reaches this limit. Screenshots and machine-readable results are written to ignored `test-results/`.

Loading reliability regression: with a production preview running, set `QA_URL` to its origin and run `node scripts/qa-loading.mjs`. It checks all main pages and service detail pages with indefinitely pending media/fonts, failed media/fonts, blocked JavaScript, disabled JavaScript, and a throttled connection, plus a client navigation and refresh with pending media. Results are saved to `test-results/loading-after.json`.

Page content must never wait for image decoding, font readiness or background-video buffering. The former global media loader could cover already-rendered pages and lock scrolling for 120 seconds; its hydration fallback stopped applying after React took ownership. Pages now display their server-rendered content directly without a global media gate or scroll lock. Existing photo previews and the video poster remain available independently.

## Content editing

Edit service descriptions, audience categories and process stages in `lib/content.ts`. Main page copy lives in its corresponding `app/` page. Metadata is defined beside each page. `content/insights.json` is reserved for approved future articles; it is empty, and Insights has no navigation or sitemap entry. Connect a CMS only when approved article content and an editorial workflow are available. No articles are invented.

## Enquiries

Complete Resend settings enable email mode automatically unless an explicit mode is set. `ENQUIRY_MODE=local` is a development-only dry run: details are discarded and no email is sent. Production rejects local mode or incomplete email settings instead of reporting a successful submission. No personal enquiry content is logged.

Copy `.env.example` to `.env.local` to configure a future integration. Email mode uses the server-side Resend API and requires an approved recipient and verified sender, plus a shared Upstash-compatible Redis REST rate limiter. Never put secrets in public environment variables or source control. Without a shared limiter, production email mode fails closed. Development email tests can use the existing in-memory limiter. A provider acceptance response does not prove final inbox delivery. Test approved email routing and provider failures before enabling real enquiries.

Set `SITE_ORIGIN` to the exact public origin for production email mode. Development validates against the local request origin, so the same Resend settings can be tested on localhost. The production proxy must overwrite `X-Real-IP` with the actual client address. Validate that contract for the selected hosting platform. Production abuse protection and retention decisions need an owner review. The local limiter intentionally uses one shared local bucket. Save credentials in `.env` or `.env.local` and restart the development server after changes. Run `node --import tsx scripts/send-test-email.ts recipient@example.com` to send both templates once to a single test inbox. For Vercel, set `ENQUIRY_MODE=email`, all Resend settings, `SITE_ORIGIN`, and both Upstash variables in the Production environment, then redeploy.

## Before publication

This task made local changes only; a live deployment was separately inspected on 13 October 2026. Set `SITE_URL=https://vedagroup.uk` before building production; production builds on that origin are indexable by default. Development, Vercel previews and nonofficial origins remain nonindexable. Set `SEO_INDEXING=false` for staging and use hosting access protection for private previews. The live host currently redirects non-www to www, contrary to the confirmed canonical origin. Correct that hosting rule before enabling the optional `SEO_CANONICAL_REDIRECT=true` application redirect; otherwise a loop results. See `outputs/seo/` for current evidence and release blockers, and `docs/SEO-PLAN.md` for the previous plan.

Confirm the legal company identity, logo and brand direction; available services and audiences; public contact details; email recipient and sender; privacy notice and retention; processors and hosting disclosures; and all final copy. Privacy and cookies now have visitor-facing notices based on the implementation; the disclaimer remains a review draft. Outstanding business facts for the privacy notice are recorded in `docs/PRIVACY-IMPLEMENTATION-REVIEW.md`. Optional analytics and tracking are disabled; no cookie banner is needed for optional technologies that are not installed.

Host with a supported Next.js Node runtime (Vercel-compatible architecture), HTTPS, and server-only environment variables. Confirm the primary domain/canonicals before launch; DNS remains the owner's launch task. Back up source and lockfile to an owner-controlled private repository. Rotate secrets if compromised; apply dependency updates with the validation commands above. No CMS account, hosting account or administrator credential has been created.

## Assets

Temporary text wordmark only. Manrope is bundled through `@fontsource/manrope` under its included font licence. Photos are downloaded from Unsplash and served locally:

- Architecture: https://images.unsplash.com/photo-1486406146926-c627a92ad1ab
- London: https://images.unsplash.com/photo-1513635269975-59663e0ac1ad

Record owner approval of imagery before launch; the photographs illustrate international places and do not represent Veda Group offices. The 30 December 2026 imagery update adds 26 generated editorial WebP assets, with prompts and saved paths in `content/unique-image-prompts.json`. Each editorial photograph is assigned to one page/section; matching desktop/mobile renderings belong to the same section. See `docs/UNIQUE-IMAGERY.md` and run `node scripts/qa-unique-imagery.mjs` against a running production preview to check cross-page reuse.

## Design and route map

Home → introduction → four services → audiences → relationship-led growth → five-stage approach → about → enquiry CTA. Navy, muted teal, white and neutral grey; consistent typography, borders, spacing and responsive layouts. All four service detail pages include potential situations, support, engagement start and availability qualifications. Legal drafts and inactive Insights are separate routes.

Framework installation reference: https://nextjs.org/docs/app/getting-started/installation
