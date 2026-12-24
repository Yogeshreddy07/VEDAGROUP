# Media reliability - 24 December 2026

The hero serves the existing 1080p Tower Bridge file unchanged on every connection. It never falls back to the 576p encode. Reduced-motion visitors retain the poster; blocked autoplay provides a manual play button. Buffering preserves the last frame, and playback pauses when off-screen or in a hidden tab.

Pages display their server-rendered content directly. The former full-screen loader waited for every image, font and the hero video's canplaythrough event, so a stalled request could cover a successfully rendered page and lock scrolling for two minutes. Its eight-second bootstrap escape stopped applying after React took ownership. That media gate, bootstrap script and scroll lock have been removed. Images, fonts and video now load independently of page visibility.

Editorial images use the existing local files without additional image optimization. Inline previews remain while downloads are pending, failed requests can retry, and connectivity restoration retries the original asset. All audience photos preload; switching retains the previous photo until its replacement loads. Image sections remain visible without scroll enhancement.

Validation:
- Production build, TypeScript, and all 29 existing tests pass.
- Media browser checks passed fast mobile, throttled 3G, 2G source policy, blocked media, blocked scripts, disabled JavaScript, blocked autoplay, and video byte-range responses.
- Loading regression checks pass on 13 main and service pages across indefinitely pending media/fonts, failed media/fonts, blocked scripts, disabled JavaScript and a throttled connection (65 page checks), plus client navigation and refresh with pending media. No page is covered or scroll-locked by media readiness.
- Local media references contain no missing files. The video asset was not modified or re-encoded.

Run browser checks against a fresh production preview on port 3849 with `node scripts/qa-media.mjs`, or set QA_URL. Screenshots and results are local under outputs/media-qa. Regenerate image previews after changing photos with `node scripts/generate-image-previews.mjs`.

Run the loading regression with `node scripts/qa-loading.mjs` and `QA_URL` set to the production preview origin. Results are saved to `test-results/loading-after.json`.
