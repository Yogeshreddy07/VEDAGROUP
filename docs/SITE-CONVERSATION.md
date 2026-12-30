# Before-footer conversation banner

Updated 30 December 2026.

`components/site-conversation.tsx` renders the existing `CtaBand` once at the end of the root layout's main content. All 16 existing content routes have the banner, including services and their detail pages, industries, approach, careers, events and legal pages. Contact is excluded because the primary link leads there. Unknown routes are also excluded.

The previous page-level instances on Home, About and Who We Help have been removed to prevent duplication. Existing in-page enquiry links and service-specific copy are preserved. The original banner copy, contact destination, services destination, animation and responsive CSS are unchanged.

Existing Home/About/Who We Help backgrounds are preserved. Nine new illustrative architectural backgrounds give the remaining main pages distinct imagery. Legal and unpublished Insights pages use the banner's navy backdrop without an extra photograph. Prompts and final asset locations are recorded in `content/conversation-image-prompts.json`.

The shared component remounts the banner on pathname changes so its scroll animation is recalculated on client navigation. It is also rendered in the initial HTML; it does not depend on JavaScript for the invitation or links to be visible.

Verification uses `scripts/qa-unique-imagery.mjs`: one banner on each content route and none on Contact, final placement in main, correct destinations, image uniqueness, responsive overflow, client navigation to Contact and back, and server rendering with JavaScript disabled.

Production build and the browser audit passed. All 17 routes were checked at 1440px and 390px. Normal-motion screenshots for About, Our Approach, Careers and Events were also checked; the invitations remain visible and usable as they scroll into view. Evidence is saved in `test-results/unique-imagery/` and `test-results/conversation/`.
