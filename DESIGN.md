# Design system: "Print"

Teal ink on cream paper, one red. Pages read like a printed broadsheet: big Instrument Serif
headlines, Garamond body, Space Mono labels, halftone dots instead of shadows or gradients.
Source of the direction: https://claude.ai/artifact/XNjiHuH7p6fUeMJqQbB7Pg

## Site map (2026-12)

| Section     | Route        | Home section | Notes                                         |
|-------------|--------------|--------------|-----------------------------------------------|
| About       | /about       | AboutTeaser  | Bio, how I work, now, CV, interests           |
| Work        | /work        | SelectedWork | Case studies, numbers, projects, roles + dates |
|             | /work/[case] |              | Wheelbase, Lociros, Grammario                 |
| On language | /language    | OnLanguage   | Beliefs, noun exhibit, constellation, demos   |
| Writing     | /writing     | Writing      | Posts grouped by year; /writing/[slug]        |
| Contact     | #contact     | (footer)     | Every page ends in the contact plate          |

Redirects live in `next.config.ts` (/journal, /linguistics, /projects, /contact).
Kickers are a mono label and a hairline rule. No Greek letters or numbering.

## Tokens (`app/globals.css`)

| Token        | Light     | Dark      | Use                                   |
|--------------|-----------|-----------|---------------------------------------|
| --paper      | #f3e9cf   | #0a2a33   | Page                                  |
| --ink        | #0b2b35   | #f3e9cf   | Headings, body                        |
| --mute       | #4b6670   | #9fb4b1   | Secondary text (≥4.5:1)               |
| --teal       | #0f3e4c   | #061e25   | Printed plates                        |
| --cream      | #f7e4a9   | #f7e4a9   | Highlighter, text on plates           |
| --red        | #d94a2b   | #f07250   | Large marks only (numerals, ring)     |
| --seal       | #b83a1c   | #f07250   | Red text at body size                 |

Never put `--red` on small text in light mode (3.4:1). Use `--seal`.

## Type

- Display: Instrument Serif 400 + italic (`font-display`). Latin only; Cyrillic falls back to Garamond.
- Body: EB Garamond, 19px base, long-form 20px/1.6.
- Labels: Space Mono, 12.5px, sentence case, `.mono`. No all-caps anywhere (labels, buttons, chips, share image).
- Logo mark: the Old Slavonic М in Pochaevsk (`lang="cu"`), used in the header, hero, favicon and share image.
- Margin notes: Caveat (`.hand`), decorative and `aria-hidden` only.

## Components

- `Kicker` (LABEL ────), `Section` + `Mark` (cream highlighter phrase), `MoreLink`.
- `PageHeader`: teal plate with halftone corner; every inner page starts with one.
- `.plate` (+ `.dots`, `.dots-full`, `.cream`): printed panel. Not `.block`, which is Tailwind's display utility.
- `WorkCards`, `MinorProjects`, `EssayList` (`.fill-row` teal hover fill), `ClaimList`.
- `HomeHero` and `HalftoneImage`: canvas halftones, teal on cream, static after the first draw.
- Buttons are pills. Primary is solid teal and lifts onto a red offset shadow.

## Motion

- Scroll reveals use CSS scroll timelines (`.reveal`, `.reveal-wipe`, `.marker`). No JS, and
  unsupported browsers or reduced-motion users see the finished state.
- Canvas halftones draw once (~1.5s) and stop. Reduced motion draws the final frame.
- The noun exhibit autoplays only while on screen, and stops for good after a click.
