# Pan Portfolio Project Context

Last updated: 2026-07-02

## Project Goal

This is Pan Hu's personal portfolio website. The site is used to build trust with potential clients who may hire Pan for website building, website optimisation, digital marketing, Shopify/brand website work, SEO/GEO, content strategy, and conversion-oriented design.

Important boundary: this is Pan's personal portfolio, not an Ertha Home website. Ertha Home is only one portfolio case study.

## Current Positioning

- Name: Pan Hu
- Role: Digital Marketing & Website Designer
- Location/context: Melbourne based digital marketing and website design
- Core offer: websites that look distinctive, explain the offer clearly, and connect design decisions with search visibility, content performance, and client enquiries.
- Main service lanes:
  - Project Management
  - Brand Website Design
  - SEO & GEO Optimisation
- Main portfolio cases:
  - Yangmei Brand Strategy
  - Ertha Home
  - Personal Content Creation

## Project Folder

`C:\Users\Pan\Documents\Ertha Home\bong-effect-replica`

## Tech Stack

- Static site: `index.html`, `styles.css`, `script.js`
- No framework is currently required for edits.
- Fonts: Google Fonts `Kanit` and `Noto Sans SC`
- Assets live in `assets/`
- Current preview URL used during development:
  `http://127.0.0.1:4175/?v=cyber-20260702-27#hero`

If the preview URL stops working after changing Codex account, restart or recreate a static local server for this folder and open the same file through localhost/127.0.0.1. The exact server process may not survive account/session changes.

## Current Site Structure

1. Fixed floating navigation
   - Left-top capsule nav, inspired by `https://cz-dotcom.github.io/bong-portfolio/#hero`
   - Shows active section label: Home / Services / Projects / About / Contact
   - Menu button expands the section menu
   - Navigation changes to light styling on the white Services section

2. Hero
   - Large centered title: `Hi, I'm Pan`
   - Left copy block with eyebrow, role line, short introduction, and two CTAs
   - Right portrait image with subtle glow and mouse-follow tilt
   - Background data-rain canvas with low-opacity violet/pink particles
   - The old top pills `DIGITAL MARKETING / WEB DESIGN / SEO + GEO` and `LIVE PORTFOLIO SYSTEM` have been removed from HTML

3. Proof row
   - Shopify
   - SEO/GEO
   - Content
   - Strategy

4. Services
   - White section with large `Services` title
   - Three list rows using large 01 / 02 / 03 numbering

5. Selected work preview strip
   - Horizontal case cards
   - Clicking cards scrolls to the matching project

6. Projects
   - Dark rounded section
   - Large `Projects` title with gradient underline
   - Main carousel with project selector tabs, image carousel, metrics, and bottom card navigation

7. About
   - Large `About` heading
   - Background and capability list

8. Contact
   - Contact card with email, phone, and LinkedIn links

## Key Files

- `index.html`: page content and section structure
- `styles.css`: complete visual system, responsive layout, section styling, hover/focus states
- `script.js`: nav state, mobile menu, data-rain canvas, portrait tilt, reveal animations, case strip parallax, carousels
- `assets/hero-pan-avatar-transparent.png`: hero portrait
- `assets/yangmei-*`: Yangmei project visuals
- `assets/01_topdown.png`, `02_tabletop.png`, `03_detail.png`, `04_handheld.png`, `05_use.png`: Ertha Home/content visuals

## Current Progress

Completed:

- Rebuilt the visual style toward the reference site: dark background, Kanit typography, large gradient titles, glass panels, purple/pink accents, rounded black project section, white services section.
- Preserved Pan's existing content and conversion path.
- Restored and adapted the selected work/projects content.
- Added floating navigation with active section tracking and menu interaction.
- Added data-rain background and portrait hover tilt.
- Removed both top hero pills after user feedback.
- Updated cache-busting query versions through `20260702-27`.

## Known Issues / Watch List

- The preview URL shown in the browser may still display an old query version such as `?v=cyber-20260702-11`; always ask the user to open the latest version after edits.
- Google Fonts can fail inside restricted preview environments; fallback fonts should still work.
- Some generated preview screenshots exist in the project folder (`preview-*.png`). They are evidence artifacts from visual QA and can be removed later if the user wants a clean folder.
- The unused CSS keyframe `portraitFloat` still exists but is not applied to `.hero-portrait`. Do not re-enable default portrait floating unless the user asks.

## Current TODO

- Continue visual polish from user comments.
- Verify every requested UI change in browser at desktop and mobile widths.
- Consider cleaning old preview screenshots when the design is approved.
- Final pass before publishing:
  - Check mobile 390px and desktop 1365px.
  - Check no horizontal overflow.
  - Check menu open/close.
  - Check project carousel and image carousel.
  - Check contact links.
  - Check reduced-motion behavior.

## Handoff Instructions For New Codex Account

Start by reading these files in order:

1. `PROJECT_CONTEXT.md`
2. `DESIGN_GUIDE.md`
3. `CHANGELOG.md`
4. `PROMPTS.md`
5. `index.html`
6. `styles.css`
7. `script.js`

Then open the preview URL or start a local static server for the project folder. Do not change content positioning unless Pan explicitly requests it. Most future requests are likely small visual refinements based on browser comments.
