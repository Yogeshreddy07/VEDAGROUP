# Unique imagery update

Updated 30 December 2026.

Replaced repeated editorial photography across the home page, contact page, services overview, four service detail pages, audience profiles, industry profiles, approach steps, career culture stories, mobile event formats and page-specific calls to action.

26 original photographs were generated with the built-in image_gen tool and copied into `public/images/editorial/` as WebP assets. Existing unused photographs were assigned to the service collection and one home audience slot. Existing source assets were preserved. Full scene prompts and final asset paths are recorded in [the prompt manifest](../content/unique-image-prompts.json).

The same logical section uses its assigned image across desktop and mobile. Different sections and pages use different photographs. The director portrait, actual client logos, Earth texture and background video retain their existing purposes. Related-service links now use text and an arrow instead of repeating the service hero images.

## Verification

- `npm run typecheck`: passed.
- `npm test`: 29 tests passed.
- `npm run build`: passed, including the regenerated image previews.
- `node scripts/qa-unique-imagery.mjs`: passed on 15 routes at 1440px and 390px; 52 distinct image assignments with no file/hash reuse between pages, no broken images, no horizontal overflow and no browser runtime errors.
- Privacy and cookie pages passed automated WCAG A/AA accessibility checks at both widths.
- Generated asset contact sheet and representative desktop/mobile page screenshots were visually inspected.

The browser audit deduplicates responsive renderings within each page, then compares photo file hashes across pages. It checks all rendered image layers, including inactive audience and story images. To repeat it, build and start the site, then run the script; `QA_URL` can override the default local origin.

Local audit results and screenshots are saved in `test-results/unique-imagery/`. The contact sheet is saved in `outputs/unique-imagery-contact-sheet.png`.
