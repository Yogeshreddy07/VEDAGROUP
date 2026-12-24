# Contact and approach refinement

Use the approved About page typography and Veda palette: navy #10243A, ocean #071E31, slate #4C5D6D, silver #EDF2F5, white #FFFFFF and mint #A7D3CD. Open Sans 700 for headings, 600 for labels and 400 for body copy.

Contact layout: compact left-aligned introduction; London photograph and concise next-step context at left; a carefully spaced enquiry form at right. Group fields by person and purpose. Keep existing field names, service slugs, country picker, validation, local-mode warning, privacy acknowledgement, submission and status handling. Avoid fake contact details, decorative icons, dots and oversized advertising heroes.

```
[ Contact us / clear introduction | brief invitation ]
[ London photograph             | Your details      ]
[ What happens next             | Your plans        ]
[ Three focus markets           | Send enquiry      ]
```

Approach layout: simple text stage navigation above contextual photography and a concise stage explanation. Image and text respond together to stage selection. Images illustrate listening, market context, planning, connections and collaboration. Keep keyboard controls, URL state, engagement models and reduced motion support.

Critique before implementation: do not add another full-width photographic marketing hero or another decorative process infographic. The form is the focus of Contact, and photography anchors the Approach interaction. No generated office evidence, invented response times or new form workflow.

## Final review

Contact prioritises the form before supporting photography on mobile and tablet. Field groups retain all existing submission names and constraints. Service names in the picker are shorter, but the service slugs and URL preselection are unchanged. The custom selector now has a native clickable label. Typed values use regular weight, 16px text; field labels use 600 weight.

Approach uses existing local images for each of the five stages. The earlier numbered circles, oversized stage type and boxed outcome treatment have been replaced by text selectors, substantial photography and concise explanations. Selected-stage URLs and keyboard controls remain supported.

Production build, TypeScript and all 29 existing tests pass. Browser review at 390 and 1440px, plus overflow checks at 320, 768 and 1920px, passes. Axe page-body scans report no violations. Mocked submissions verify service preselection, required-field focus, country and service pickers, pending state, correct payload, success reset and failure preserving values. All stage images, stage selection, keyboard navigation and reduced motion pass. No real enquiry was submitted. Browser runtime errors: none. Raw results: `outputs/contact-approach-audit.json`.
