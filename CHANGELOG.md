# Changelog

All notable changes to the NeighbourGood website are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).
Versioning follows [Semantic Versioning](https://semver.org/).

---

## [2.0.0] — 2026-12-25

A new website, written for the person who would start NeighbourGood for their
street, with everyday use first.

### Added
- **Illustrated street** as the hero, under "Your street already owns a ladder".
  The same street returns in the crisis section during a power cut, with a
  switch between Blue Sky and Red Sky.
- **"What do you have at home?"** picker, taken from the app's onboarding.
- **Start one for your street:** three steps, plus texts to copy for whoever
  could host, the group chat and the stairwell.
- **Questions neighbours ask**, about cost, data, languages and lending.
- **Hosting guide** (`hosting.html`) with the installer, first steps, server
  requirements and manual install. Old links to `/#install` still work and lead
  to the *Start one* section.
- **Note about the maintainer** in the footer, with links to their GitHub
  profile, Horizon and Moral Core.
- Own link preview image (`images/og.png`).

### Changed
- **Dark mode** shows the street at night with lit windows. The theme now
  follows the system setting until someone uses the switch.
- The app preview is HTML and follows the theme, replacing the slideshow.
- The site works without JavaScript.
- `DESIGN.md` rewritten for the new design.

### Fixed
- **Docker is needed for a real community.** The site said it was optional; the
  install without Docker is only for trying things out.
- **Bluetooth messages need the BitChat app**, which the site didn't mention.
- The hosting guide says that there are no automatic backups yet.

### Removed
- The four scenarios (Hatay, Kreuzberg, Kerala, Rocinha), which were invented
  stories.
- The mesh animation, scroll reveals and the screenshot slideshow, including its
  six images (about 1.8 MB).

## [1.4.1] — 2026-11-19

### Changed
- **Install snippet uses the ready-made Docker images** (NeighbourGood 2.10):
  `docker compose up -d` instead of `docker compose up --build`, and the
  System requirements note says images exist for amd64 and arm64 instead of
  asking for swap before installing, since nothing is built on the server
  any more.

## [1.4.0] — 2026-11-19

Unslop pass: fewer generated-looking tells, same brand and sections.

### Changed
- **Headline without the italic accent** — "Share more. Own less. Help each
  other." is now three upright lines in one colour. The italic violet last line
  was the most AI-looking detail on the page.
- **Hero shows the product** — the install terminal is replaced by the app's
  *Needs you* panel built in HTML (Jonas asking for the drill, with Approve,
  Decline and Message). The one-line installer moves under the buttons as a
  quiet, copyable line.
- **Sentence case everywhere** — the uppercase, widely spaced labels
  ("OPEN SOURCE · GPL-3.0", "—— FEATURES", "SEE IT IN ACTION", scenario
  places, table headers, "What you get", "More from the maintainer") and the
  Title Case card titles, captions and buttons are now plain sentence case.
- **No decoration that says nothing** — the 01–06 index numbers on the feature
  cards, the flag emoji on the scenarios, the cloud of feature pills (now one
  sentence), the dark band of tech badges (now one sentence), the violet colour
  wash behind the hero, the hover lift on cards and the 3D tilt on the
  screenshot frame are gone.
- **Plainer copy** — specific headings ("What a street needs to share, and to
  get through a crisis", "Four neighbourhoods, four situations"), "Also
  included" now says 12 languages (it said 7), and the scenarios are described
  as possibilities rather than "real communities".
- `DESIGN.md` updated: no italic accent, sentence-case labels, hero preview.
- Stylesheet cache-buster `style.css?v=14`.

## [1.3.3] — 2026-11-17

### Changed
- **Honest server sizing** in System requirements: a 5 € server is now
  described as plenty for a neighbourhood (and several side by side), since
  most neighbourhoods are well under 200 people. Minimum RAM raised from
  512 MB to 1 GB, with a note to add swap on 1 GB servers because the build
  during install and update needs about 1 GB on its own. The retired
  Hetzner CX11 name is dropped.

## [1.3.2] — 2026-11-17

### Changed
- **New app screenshots** in the "A look inside the app" slideshow, taken from
  NeighbourGood 2.8 with sample data: Communities (map of Berlin and your
  community card), Shared Resources (the new expandable cards, one opened) and
  Settings (Telegram, Bluetooth mesh and webhooks). They are 2× sharp
  (1760×1280, shown at 880×640).
- **Screenshots follow the site theme** — each slide has a light and a dark
  image; the dark one shows when the theme toggle (or the system setting on
  first visit) is dark.
- Bumped the stylesheet cache-busting query to `style.css?v=13`.

## [1.3.1] — 2026-11-17

### Changed
- **No amber left** — `--color-warning` is now warm brown, matching the app
  (v2.7.0): `#6b4a33` on `#f3e7da` in light mode, `#d4bc9f` on `#2e241b` in
  dark mode. The old amber values (`#d97706`, `#fbbf24`, `#451a03`) are gone
  from the stylesheet.
- Bumped the stylesheet cache-busting query to `style.css?v=12`.

## [1.3.0] — 2026-11-17

Redesign "A · Evolve": the same look, with tighter rules and no orange.

### Changed
- **New logo.** The house mark is redrawn as a violet tile with an arched door
  (instead of a dot), so it stays readable at favicon size. The violet matches
  the buttons, so brand colour and action colour now agree. `images/logo.svg`,
  `images/favicon.svg`, and the nav and footer marks are updated. "Good" in the
  wordmark is violet too.
- **No more orange.** `--color-accent` (kickers, mesh hubs, small labels) is now
  a warm brown (`#7a5c47` light, `#c9b8a6` dark) instead of terracotta.
- **Calmer type and colour.** `--color-text-subtle` now has readable contrast
  (`#8f6a52` light, `#8b93a1` dark). The hero subtitle, section intros and the
  hero install note are slightly smaller. "View on GitHub" is now a quiet
  text-style button, so the install button is the only filled action in the hero.
- **Install section.** It is now titled "Run NeighbourGood on your own server",
  starts with three quick steps (one-line installer, open the app, create your
  community) and keeps the manual Docker Compose path below them. The
  requirements note mentions running at home on an old laptop, a mini PC or a
  Raspberry Pi, and the higher needs of local AI features.
- The primary hero button now reads "Install NeighbourGood", and terminal titles
  read `neighbour@server:~`, so the site no longer suggests it is only for a
  Raspberry Pi.

### Added
- A **Blue Sky / Red Sky strip** directly under the hero, naming both modes.
- A **row of four top features** under it: lend and borrow, swap skills, meet up,
  ready for a crisis.
- Bumped the stylesheet cache-busting query to `style.css?v=11`.

## [1.2.1] — 2026-07-08

### Fixed
- **Mobile horizontal overflow in the hero** — the hero grid items lacked
  `min-width: 0`, so the terminal's unbreakable `git clone …` line set the
  single-column grid's minimum width and pushed the whole hero wider than
  the phone screen, cutting off both the subtitle text and the install
  commands. The column now shrinks to the viewport and long command lines
  scroll horizontally inside the terminal instead (copy still yields the
  full commands).
- **Cramped mobile nav** — the "Get Started" button wrapped onto two lines
  and the wordmark sat flush against the hamburger. The button no longer
  wraps and is more compact on small screens, the nav uses tighter mobile
  padding, and the hamburger moves to the far right with the brand pushed
  left (theme toggle and CTA grouped beside the hamburger).
- The 640px terminal font-size reduction now actually applies — it targeted
  `.terminal`, but the commands' size is set on `.terminal code`. Hero
  buttons also go full-width on very small screens instead of centring at
  intrinsic width.
- Bumped the stylesheet cache-busting query to `style.css?v=6`.

---

## [1.2.0] — 2026-07-08

### Added
- **Animated mesh-network hero** — a canvas of drifting nodes (with terracotta
  "hub" nodes for the neighbourhood Pi) linked by proximity lines, with glowing
  message pulses that hop node-to-node through the mesh. Theme-aware, pauses
  when off-screen or the tab is hidden, and fully disabled under
  `prefers-reduced-motion`.
- **Terminal boot-up animation** — the hero install commands reveal line by
  line with a blinking block caret, like output scrolling in. Copy-to-clipboard
  still yields the clean, complete command list.
- **3D tilt on the screenshot slideshow** — the frame subtly rotates toward the
  cursor (fine-pointer devices only, reduced-motion aware).
- Display serif **Fraunces** for headings (Georgia fallback), including the
  italic hero accent line.

### Changed
- Hero redesigned from a centered stack into an asymmetric editorial split:
  oversized three-line headline with italic accent on the left, live terminal
  and endpoint list on the right; the pill badge is now a small mono eyebrow.
- Screenshot slideshow enlarged from 460px to 880px (native screenshot width)
  and reframed: the macOS traffic-light dots are gone, replaced by a clean
  browser chrome with a padlock address pill; arrows fade in on hover.
- Terminal blocks lose their traffic-light dots too, gaining a
  `neighbour@pi:~` title bar with a hairline rule instead.
- Section headers are left-aligned with a mono, rule-prefixed kicker label in
  the terracotta accent.
- Sticky nav is now translucent with backdrop blur and gains a shadow once
  scrolled; feature/scenario cards lift slightly on hover.
- Bumped the stylesheet cache-busting query to `style.css?v=5`.

---

## [1.1.0] — 2026-06-19

### Changed
- Brand palette refreshed to match the app: **violet** is now the primary
  accent in both light (`#4f46e5`) and dark (`#818cf8`) themes, and the previous
  **terracotta** is repurposed as the secondary accent (`--color-accent`),
  replacing the underused green. The NeighbourGood logo stays terracotta in both
  themes — `.brand-icon` / `.brand-accent` now follow the secondary accent.
- Hero heading accent is now solid violet instead of a hardcoded green gradient.
- Feature and scenario tiles redesigned in a flat editorial style: removed the
  soft drop-shadows and tinted rounded-icon boxes, added serif index numbering
  (`01`–`06`) and hairline header rules, with a restrained border-colour hover.
  Feature icons become small colour-coded corner marks. The install "What you
  get" card and the hero terminal block are unchanged.
- Bumped the stylesheet cache-busting query to `style.css?v=4` so returning
  visitors receive the new styles.

---

## [1.0.0] — 2026-03-06

### Added
- CSS custom properties for terminal/code-block colour palette
  (`--color-terminal-bg`, `--color-terminal-text`, `--color-terminal-prompt`,
  `--color-terminal-comment`, `--color-terminal-btn-*`) replacing all
  hardcoded hex values in terminal, tech-strip, and copy-button styles
- `.install-note` CSS class to replace an inline `style` attribute on the
  install section paragraph

### Changed
- Consolidated shared card styles for `.feature-card`, `.scenario-card`, and
  `.endpoints-card` into grouped selectors; each card retains only its unique
  `padding` value
- Consolidated shared layout/typography for `.btn-hero` and
  `.btn-hero-secondary` into a grouped selector; each variant retains only
  its colour, border, and shadow differences
- Clipboard copy handler now includes a `.catch()` callback to gracefully
  handle cases where the Clipboard API is unavailable or permission is denied

### Fixed
- Removed duplicate `grid-template-columns: 1fr` rule for `.feature-grid`
  that was redundantly repeated in both the `768px` and `640px` media queries
