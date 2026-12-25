# NeighbourGood website design

The rules behind the site since v2.0.0. The site is the living example:
`css/style.css` holds every token, `index.html` holds the illustration, and
`js/main.js` the few interactions. There is no build step.

## 1. Who it is for

The homepage speaks to **the person who would start a group for their street or
house**. That person is usually not technical. From this follow a few rules:

1. **Everyday first.** Lending, skills and get-togethers lead the page. Crisis
   mode has one strong section further down.
2. **One main action:** *Start one for my street*. It leads to three steps and to
   texts people can copy.
3. **No terminal on the homepage.** Commands, ports and server sizes live on
   `hosting.html`, written for the neighbour who was asked to host.
4. **Plain, checkable words.** Say "a small rented server, around 5 € a month",
   not "self-hostable platform". Every claim must match the app's own
   documentation. No invented testimonials or stories.

## 2. The idea: one street, shown twice

"Your street already owns a ladder." The hero shows a street whose windows
reveal what people have at home. The crisis section shows **the same street**
during a power cut, with phones passing on requests and offers. The repetition
is the point: the network people use every day is the one that helps in a crisis.

- Both scenes are one inline SVG. The hero defines `#street-scene` and
  `#street-things`; the crisis section reuses them with `<use>`.
- **Outdoor colours** are `--st-*` custom properties with a day and a night
  palette. **Window interiors** are fixed colours in the SVG, so windows glow at
  night.
- **Red Sky** always uses the day palette, turned grey and multiplied with dark
  red, in both themes. The result has one hue, like Red Sky in the app.
- Labels in the scene say what something is (`Ladder, 3.5 m`). Crisis tickets
  carry their urgency as a word (HIGH, MEDIUM, OFFER), never by colour alone.
- On screens under 1180px the street moves below the text. On phones it is
  cropped to the two tall houses, so labels stay readable. Keep anything
  important to the right of x = 905 in the SVG.

## 3. Type

| Role | Typeface | Use |
|---|---|---|
| Display | Fraunces 600, `SOFT` 100 | Headlines, step numbers |
| Display, light | Fraunces 400 | Wordmark, app preview |
| Text | Inter 400, 500, 600 | Everything else |
| Code | JetBrains Mono 400 | Commands on the hosting page |

- Body text is 17px and lines stay under about 36em. Nothing on the page is
  smaller than 14px, except labels inside the illustration.
- Sentence case everywhere. No italics for emphasis, no coloured word inside a
  headline, no small uppercase labels above headings.

## 4. Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#fdf8f3` | `#0f0f1a` | Page |
| `--surface` | `#ffffff` | `#1a1a2e` | Message card, buttons in the header |
| `--ink` | `#2d1b0e` | `#e8e8ed` | Text |
| `--ink-soft` | `#6b4a33` | `#a9b0bd` | Secondary text |
| `--brand` | `#4f46e5` | `#818cf8` | Main buttons, logo tile |
| `--on-brand` | `#ffffff` | `#0f0f1a` | Text on `--brand` |
| `--brand-ink` | `#4338ca` | `#a5b4fc` | Links, violet text |
| `--sky` | `#cfd9ff` | `#161a3f` | Hero |
| `--band` | `#4f46e5` | `#2b2579` | *Start one* section |
| `--rose` | `#f0a9b8` | `#5e3350` | Behind the phone and the laptop |
| `--sand` | `#f3e7da` | `#1a1a2e` | Manual install |
| `--crisis` | `#320c0c` | `#320c0c` | Red Sky |

- Violet means everyday and action. Red as a surface means crisis and nothing
  else. There is no orange or amber.
- Sections are full-width fields of colour, not rows of cards.
- Text reaches at least 4.5:1 in both themes.

**Theme switch:** `data-theme` on `<html>`. The site follows the system setting
until someone uses the switch; the choice is kept as `ng-theme` in
localStorage. A short script in `<head>` sets it before the first paint.

## 5. Layout and components

- Content is at most 1312px wide, with a gutter of `clamp(20px, 4.5vw, 64px)`.
- Two-column sections use `.split`, which stacks by itself when a column would
  drop below 420px.
- Buttons are at least 44px tall; the main one is 56px. One filled button per
  area.
- The phone preview is HTML that follows the app's dashboard, so it stays sharp
  and follows the theme. Update it when the app's dashboard changes.
- Selected chips, tabs and switches use `aria-pressed`, and the styles hang on
  that attribute.

## 6. Motion and accessibility

- Nothing moves by itself. Changes happen because someone pressed something.
  Smooth scrolling is off under `prefers-reduced-motion`.
- Everything is visible at load; nothing waits for a scroll to appear.
- Without JavaScript the page still reads fully: all three messages are shown
  and controls that would do nothing are hidden.
- Both street scenes have a text description, which changes with the Blue Sky /
  Red Sky switch.

## 7. Using this in the app

The app keeps its own calmer layout rules (see `docs/design.md` in the app
repository). Shared between both are the logo, the violet, cream and night
tones, Fraunces and Inter, and the meaning of Blue Sky and Red Sky. The
illustration belongs to the website, onboarding and empty screens, not to
everyday app screens.
