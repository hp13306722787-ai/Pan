# Pan Portfolio Changelog

This file tracks project changes so a future Codex account can continue without losing context.

## 2026-07-02

### Current State

- Project folder: `C:\Users\Pan\Documents\Ertha Home\bong-effect-replica`
- Current cache version: `20260702-27`
- Latest known preview URL:
  `http://127.0.0.1:4175/?v=cyber-20260702-27#hero`

### Completed

- Installed/used the `ui-ux-pro-max` design workflow for UI/UX refinements.
- Reworked the original partially completed personal website into a stronger cyber/glass portfolio.
- Confirmed the site is Pan's personal portfolio, not an Ertha Home site.
- Kept Pan's content positioning:
  - Digital Marketing & Website Designer
  - Shopify, SEO/GEO, Content, Strategy proof points
  - Services, Selected Work, About, Contact conversion flow
- Changed overall visual direction to match the reference site:
  `https://cz-dotcom.github.io/bong-portfolio/#hero`
- Switched fonts to Kanit and Noto Sans SC.
- Added dark background, grey gradient titles, purple/pink glass accents.
- Added compact floating top-left navigation with section label and dropdown menu.
- Added nav light-mode styling for Services section.
- Rebuilt Services as a white section with large title and numbered rows.
- Rebuilt Projects with a large heading, gradient underline, dark rounded shell, tabs, carousel, metrics, and card navigation.
- Preserved and adapted selected work/project case content:
  - Yangmei Brand Strategy
  - Ertha Home
  - Personal Content Creation
- Added case strip with horizontal card preview.
- Added data-rain canvas background in hero.
- Added portrait glow and desktop pointer tilt.
- Removed the previous right-side hero data console.
- Removed the top hero pill `Digital marketing / Web design / SEO + GEO`.
- Removed the top hero pill `Live portfolio system`.
- Made the hero H1 static instead of typewriter partial text.
- Created handoff documentation:
  - `PROJECT_CONTEXT.md`
  - `DESIGN_GUIDE.md`
  - `CHANGELOG.md`
  - `PROMPTS.md`
- Verified in browser during development:
  - Desktop, narrow desktop, and mobile had no horizontal overflow.
  - Mobile menu opened.
  - Services nav switched to light mode.
  - Hero copy and portrait did not overlap.

### User Feedback Already Applied

- Restore cyberpunk-style personality instead of a plain professional template.
- Add data elements.
- Preserve conversion path.
- Bring original selected work section back into the stronger style.
- Remove Marketing performance snapshot module.
- Move `HI, I'M PAN` to top center.
- Change role line to `Digital Marketing & Website Designer` and keep it on one line where possible.
- Change About heading to `ABOUT`.
- Center and reduce Projects/About big titles.
- Make Contact headline smaller and tidier.
- Add movement to the character, then cancel default up/down floating.
- Place character on the right and buttons on the left.
- Match the reference site's visual effects while preserving Pan's content.
- Delete the top right hero pill.
- Delete the top left hero pill.

### Generated QA Artifacts

The following screenshots were generated for visual QA and remain in the project folder:

- `preview-1074.png`
- `preview-1365.png`
- `preview-390.png`
- `preview-final-1074.png`
- `preview-final-1365.png`
- `preview-final-390.png`
- `preview-menu-mobile.png`

These can be removed later if the user wants a clean project folder.

## Ongoing TODO

- Continue applying browser comments.
- Keep user content unchanged unless explicitly requested.
- Keep cache version updated after edits.
- Re-verify no horizontal overflow after every layout change.
- Consider a final cleanup pass after design approval:
  - Remove unused CSS such as `@keyframes portraitFloat`.
  - Remove old preview screenshots.
  - Add favicon if needed to avoid 404.
  - Confirm final deploy target.

## Development Log Format For Future Updates

Use this format for new entries:

```md
## YYYY-MM-DD

### Changed

- ...

### Verified

- ...

### Notes / TODO

- ...
```
