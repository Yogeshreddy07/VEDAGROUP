# Media reliability fixes — 23 December 2026

The mobile failures came from missing image previews and error recovery, pre-hydration CSS that hid image sections, six competing audience image downloads, and silent video playback failures. Mobile width also forced the compressed 576p source regardless of available bandwidth.

Changes:
- Branded, centered Veda Group loader with three animated dots. It waits for the first-screen poster and fonts, with an independent five-second deadline even if application JavaScript fails. Below-fold downloads do not block access.
- Inline photo previews (14 KB for the complete manifest), optimized image quality, direct-file recovery when image optimization fails, preview recovery if both requests fail, and retries when connectivity returns.
- Server content remains visible before hydration. Removed the root route-loading Suspense boundary after testing revealed it left streamed content hidden with JavaScript disabled.
- HD video on adequate connections; the smaller source on 3G. Buffer reserve before playback, poster fallback during buffering, bounded HD-to-small recovery, manual playback when autoplay is denied, and off-screen/tab pausing.
- Data Saver, 2G, and reduced-motion visitors retain the poster. No fresh network media can be downloaded without a connection; inline previews keep already-delivered page content presentable.
- Audience photos load on demand and retain the previous loaded photo during switching. The scrolled header is opaque to prevent text bleed-through.

Validation:
- Production build and TypeScript passed; all 29 existing tests passed.
- `node scripts/qa-media.mjs` passes fast mobile, throttled 3G (750 kbps, 300 ms latency, 4x CPU), 2G policy, blocked media, blocked application JavaScript, JavaScript disabled, autoplay denial, and byte-range response checks. Video currentTime advances for both HD and 3G playback.
- On a fresh 3G navigation, document parsing and resource delivery still take time; the loader deadline runs from script execution, not the start of the network request. No claim of instant loading is made.
- Production host returned HTTP 206 and correct Content-Range for the existing video and photo. Both MP4s already contain front-loaded moov metadata.
- Verified every rendered main-content image loads across 13 pages at desktop width, with no runtime errors.
- Browser results and screenshots are saved locally under `outputs/media-qa/`.

Regenerate previews after changing photos: `node scripts/generate-image-previews.mjs`.
Run media checks against a production build: start Next on port 3849, then `node scripts/qa-media.mjs` (or set QA_URL).
