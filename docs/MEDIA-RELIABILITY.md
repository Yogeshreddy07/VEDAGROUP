# Media reliability - 24 December 2026

The hero serves the existing 1080p Tower Bridge file unchanged on every connection. It never falls back to the 576p encode. Reduced-motion visitors retain the poster; blocked autoplay provides a manual play button. Buffering preserves the last frame, and playback pauses when off-screen or in a hidden tab.

The white startup loader uses a larger VEDA GROUP wordmark, the business-development tagline, and three animated dots. There is no fixed preview delay. It waits for page images to load and decode, fonts to load, and the hero video to signal canplaythrough (or error). A completed visit sets a session hint that suppresses the initial loader flash; readiness is still checked on every navigation. Subsequent loading indicators appear only if media is still pending after a 500 ms grace period; that grace period never delays ready content. An eight-second bootstrap escape handles blocked application scripts, and a two-minute readiness escape prevents indefinite blocking on stalled requests. Disabled JavaScript leaves content accessible.

Editorial images use the existing local files without additional image optimization. Inline previews remain while downloads are pending, failed requests can retry, and connectivity restoration retries the original asset. All audience photos preload; switching retains the previous photo until its replacement loads. Image sections remain visible without scroll enhancement.

Validation:
- Production build, TypeScript, and all 29 existing tests pass.
- Media browser checks passed fast mobile, throttled 3G, 2G source policy, blocked media, blocked scripts, disabled JavaScript, blocked autoplay, and video byte-range responses.
- Follow-up loader checks verified cached reloads do not flash the loader, delayed media on returning visits still triggers it, and About Us navigation completes with all images loaded.
- Local media references contain no missing files. The video asset was not modified or re-encoded.

Run browser checks against a fresh production preview on port 3849 with `node scripts/qa-media.mjs`, or set QA_URL. Screenshots and results are local under outputs/media-qa. Regenerate image previews after changing photos with `node scripts/generate-image-previews.mjs`.
