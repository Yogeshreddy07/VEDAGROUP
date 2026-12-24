# Mobile editorial and motion refinement

Reference: the homepage uses substantial imagery, large responsive typography, deliberate transitions and direct touch interaction. The existing inner pages compressed desktop tabs and stacked all supporting text beneath a small image.

Retain Open Sans, navy #10243A, ocean #071E31, slate #4C5D6D, silver #EDF2F5, white #FFFFFF and mint #A7D3CD. No decorative dots, badges, counters or repeated icons. Preserve desktop composition and all existing contact routes.

Mobile layouts:

```
Approach: [readable horizontal stage names]
          [edge-to-edge photograph / integrated title]
          [short stage context / outcome]
          [large previous / next controls]
          [engagement choices with explanation directly beneath selection]

Careers:  [introduction] [native swipeable culture stories]
          [current opportunities and introduction route]

Events:   [introduction] [photograph with programme context]
          [native swipeable format stories]

Audience: [introduction] [six photographic audience stories]
          [context, relevant service and contact action in each story]
```

Critique before implementation: do not replace simple layouts with decorative animation, tiny pagination dots or automatic slide changes. Spend motion on photographs and user-controlled transitions. Use native scrolling and snapping for story decks, with visible Previous/Next buttons and keyboard alternatives. Do not lock vertical scrolling, use pinned mobile sections, or conceal server content while waiting for animation. Use a finite section entrance and restrained scroll-responsive photo movement, stop work offscreen, and disable motion under reduced motion. URLs retain meaningful selections. No fabricated jobs or event dates.

## Validation

Chrome mobile emulation at 440px with real touch events verifies swiping between Approach stages and through the Careers, Events and audience story decks. Previous/Next, arrow keys, Home/End, selected-stage visibility, inline model explanations, and audience/culture direct links pass. Layout checks at 320, 390, 440, 700, 768 and 1440px report no horizontal overflow. All images load. Desktop controls remain available and desktop screenshots have been reviewed.

Axe scans on all four mobile and desktop page bodies report no violations. Reduced motion disables section animations and photograph transforms. Server-rendered story content remains readable and scrollable without JavaScript. Browser runtime errors: none. Production build, TypeScript and all 29 existing tests pass. Raw results: `outputs/mobile-experience-audit.json`.
