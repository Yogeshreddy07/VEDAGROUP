# About page design revision - December 2026

Audience: business owners and institutional leaders assessing a cross-border business development firm. Explain what Veda does, where it focuses and who is involved without invented scale or achievements.

## Design plan

Typography: self-hosted Open Sans, as identified in Deloitte's official brand resources. Weight 700 for statements and names, 600 for controls, 400 for reading. Clear proportions and restrained tracking replace thin, tightly squeezed headings. Navigation and the existing shared CTA retain the site's original typography.

Palette: Veda navy #10243a, ocean #071e31, white #ffffff, slate #4c5d6d, silver #edf2f5 and pale mint #a7d3cd for geographic highlights. Mint identifies map connections rather than decorating individual words.

Layout:
[Company introduction | concise service context]
[Wide London panorama, unobscured by text]
[International perspective / geographic stage / country controls]
[Company approach | purpose and vision]
[Real director photograph | verified biography]
[Existing shared opportunity CTA]

## Critique before building

The old equal-width list and empty wireframe looked like a generic dashboard module. Give geography its own stage, real coastlines and prominent native country controls. A stock meeting photograph adds no evidence about Veda, so remove it. The verified director photo supplies the human element. Avoid decorative counters, country codes, tiny labels, attributed quotes and invented statistics.

Spend the visual emphasis on the geographic stage. Its entrance starts when it enters view, after the loader clears. Selecting a market updates the context and routes with finite motion. No endless spinning or repeated reveal animation on every section. All content stays visible without JavaScript; respect reduced motion.

## Sources and implementation

- Deloitte typography: https://www.deloitte.com/fr/fr/about/story/logo.html
- Deloitte About: https://www.deloitte.com/global/en/about.html
- Natural Earth public-domain land: https://www.naturalearthdata.com/about/terms-of-use/
- Land source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
- Generated fixed orthographic coastline using scripts/build-about-map.mjs. The map library runs only during asset generation, not in the browser.
- Read frontend-design and Web Interface Guidelines skills and installed Next font guidance.

Full-quality media and loader readiness are preserved. The original home video is unchanged. Owner-requested eager media loading takes precedence over default below-fold lazy loading guidance. No new generated team or office photography.
## Validation

Production build and typecheck pass. Browser review at 320, 412, 768, 1280 and 1920px: no horizontal overflow, all page images loaded, one primary heading and one shared CTA. Country controls, globe markers, keyboard activation and purpose/vision arrow keys work. Axe WCAG 2 A/AA and 2.1 AA checks at 320, 412 and 1280px report no violations. Reduced motion has no running animations; primary content and vision remain visible without JavaScript. Production browser console and runtime error logs are empty. These automated checks complement the reviewed screenshots; they are not a claim of complete accessibility conformance.
## Realistic globe refinement

Retain the approved layout, Open Sans and Veda navy palette. Replace the diagram-like surface with a satellite texture mapped onto a genuinely lit sphere. A single custom WebGL draw call supplies geographic rotation, directional sunlight, ocean reflection and a restrained atmospheric edge. No additional runtime dependency. The texture is served locally at its original resolution and is not re-encoded.

The camera slowly turns through a limited longitude range so UK, UAE and India remain visible. Selecting a country eases the view toward it. Routes and native marker buttons share the same geographic projection as the surface. Pause/resume controls are visible; hover and keyboard focus hold the globe still for selection. Stop work offscreen and in background tabs, limit rendering to 30fps and 2x pixel density, and disable automatic rotation under reduced motion. Keep the existing SVG as a usable fallback for missing WebGL or lost contexts.

Use full country names on desktop. Below 700px, use equally spaced, non-wrapping UK / UAE / India controls at 15px, with full accessible names and full market headings. This fixes the wrapped UAE label without shrinking the typography.

Validation of realistic-globe refinement: production build and typecheck pass. Production browser checks at 320, 375, 412, 700, 768 and 1280px pass with no horizontal overflow or wrapped market controls. Country buttons, marker clicks and keyboard activation update the correct details. Pause/resume and reduced motion pass. Simulated WebGL context loss recovers successfully, and a browser with WebGL disabled retains working country selection and the static globe. Axe WCAG 2 A/AA and 2.1 AA checks at 375 and 1280px report zero violations. Browser console/runtime errors: none. Raw results: outputs/earth-audit.json.

Country callout refinement: replace the rejected white rectangle with a restrained navy label, 14px regular typography, soft border and fine marker connector. Hover labels are limited to fine-pointer devices to prevent persistent touch hover. Keyboard focus reveals the label and Escape dismisses it. Mobile selection uses the existing marker highlight and market details without covering the Earth. Desktop hover, keyboard focus/dismissal and 440px touch selection verified in the browser with no runtime errors; typecheck and diff checks pass.
