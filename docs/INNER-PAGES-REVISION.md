# Inner page design revision

The accepted About and Who We Help pages are the references: Open Sans 700 for headlines, readable 16–17px text, Veda navy, substantial photography and one purposeful interaction. The rejected revision repeated home-style advertising heroes, thin condensed type, divider grids and paired sales buttons.

Tokens: navy #10243A, deep ocean #071E31, slate #4C5D6D, silver #EDF2F5, white #FFFFFF, mint #A7D3CD. Open Sans is hosted locally, using the same weights and optical proportions as About. Manrope stays in the existing navigation and footer.

Layouts, all left aligned:

```
Industries: [compact title | context] [manufacturing wide | trade] [property | education | technology]
            Select a photograph to open a focused sector panel.
Approach:   [compact introduction] [five connected steps / active-stage explanation]
            [engagement model selector | concise working agreement]
Careers:    [short introduction] [wide people image | three working principles]
            [current opportunity status | introduce yourself]
Events:     [short introduction] [reception photograph | calendar status]
            [three format choices / one concise explanation]
```

Critique before implementation: a shared marketing hero is inappropriate for these task-specific pages. The only shared opening is a compact typographic introduction; the content and compositions differ. Remove the duplicated CTA band from these four pages. Avoid decorative lines, counters (except actual ordered steps), hyphenated slogans, fake jobs, event dates and unverified benefits. Use photography as subject matter, not wallpaper under a repeated sales pitch.

Motion: one finite opening composition after the loader clears; photographic response to hover; a focus-managed sector dialog; stage and event panels respond to selection. No autoplay, scroll hijacking or motion required to read content. Respect reduced motion and render a usable no-JavaScript fallback. Interactions retain their selection in the URL hash.

## Manufacturing asset

Built-in image generation was used. Saved asset: `public/images/editorial/manufacturing-v2.png`. It is an illustrative sector image, not a photograph of a Veda facility. Existing team and event imagery is retained.

Final prompt: Create a premium editorial architectural photograph for the manufacturing sector of Veda Group, an international business development firm. Wide landscape 3:2 composition. A real-looking modern precision manufacturing factory floor, viewed from a slightly elevated three-quarter angle, rows of CNC machining centres and one restrained orange industrial robot in an orderly immaculate silver and graphite production hall, tall structural columns, skylights and soft natural daylight, subtly blue neutral tones. Strong depth and realistic material detail. Calm, substantial industrial investment rather than sci-fi. No people, no logos, no typography, no signage, no overlay, no collage, no artificial glow, no exaggerated saturation. Composition should work both as wide card crop and a full image. Photographic naturalism, architectural magazine quality.

## Review

Desktop and mobile screenshots reviewed for all four routes. Native dialog controls, Escape, focus return, five stage choices, engagement models, event formats, arrow keys and direct hash links verified in the browser. Width checks at 320, 390, 768, 1440 and 1920px pass without horizontal overflow. Reduced motion and server-rendered content without JavaScript pass. Axe scans of the four page bodies at 390 and 1440px, and the sector dialog, report no violations. Browser runtime errors: none. Production build and TypeScript checks pass. Raw results: `outputs/inner-revision-audit.json`.
