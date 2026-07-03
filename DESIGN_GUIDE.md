# Pan Portfolio Design Guide

Last updated: 2026-07-02

## Design Direction

The current direction is based on this reference:

`https://cz-dotcom.github.io/bong-portfolio/#hero`

Target feeling:

- Personal designer portfolio
- Strong visual identity
- Dark, premium, cyber/glass mood
- Big typography with lots of negative space
- Data/marketing undertone without looking like a dashboard
- Clear conversion path for website review/contact

Do not make it look like a generic SaaS landing page. It should feel like a bold personal portfolio for a digital marketer and website designer.

## Visual Principles

- Use large, confident section titles.
- Keep content concise and readable.
- Use dark sections for identity and work, white section for Services contrast.
- Use glass panels sparingly for cards and framed content.
- Keep the page content-first; decorative effects should support hierarchy, not overwhelm.
- Preserve the conversion path:
  - Hero CTA: `Book a website review`
  - Secondary CTA: `View selected work`
  - Final contact section

## Color System

Current CSS tokens in `:root`:

```css
--bg: #0c0c0c;
--bg-2: #070707;
--panel: rgba(17, 17, 17, 0.72);
--panel-strong: rgba(11, 11, 11, 0.92);
--text: #d7e2ea;
--muted: rgba(215, 226, 234, 0.68);
--faint: rgba(215, 226, 234, 0.42);
--line: rgba(215, 226, 234, 0.14);
--cyan: #8cc8ff;
--magenta: #ff9ffc;
--lime: #c084fc;
--amber: #d8b4fe;
--blue: #5227ff;
--danger: #ff5d6c;
--shadow-cyan: 0 0 28px rgba(140, 200, 255, 0.18);
--shadow-magenta: 0 0 28px rgba(168, 85, 247, 0.24);
```

Usage:

- Main background: `#0c0c0c`
- Main text: `#d7e2ea`
- Secondary text: `rgba(215, 226, 234, 0.68)`
- Main accent: purple/pink, especially `#ff9ffc`, `#c084fc`, `#5227ff`
- Services section: off-white `#f8f8f6` with dark text

Avoid:

- Reintroducing bright neon green as the primary CTA color.
- Making the page mostly blue/cyan.
- Using beige/tan/luxury-brown palettes.
- Adding decorative orb/bokeh backgrounds.

## Typography

Fonts:

- Heading/body: `Kanit`
- Chinese fallback: `Noto Sans SC`
- System fallback: `system-ui`

Current Google Fonts import:

```html
https://fonts.googleapis.com/css2?family=Kanit:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,300;1,400&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap
```

Typography rules:

- Main hero/title headings should be uppercase and heavy.
- Section titles use large Kanit, weight 900.
- Body copy should be lighter, around 300-400, with generous line height.
- Do not use negative letter spacing.
- Do not scale font size directly with viewport width outside existing clamp rules.

Key title patterns:

```css
h1 {
  font-size: clamp(58px, 11.4vw, 160px);
  font-weight: 900;
  line-height: 0.9;
}

.project-heading h2,
.about-layout .about-title {
  font-size: clamp(64px, 11vw, 152px);
  font-weight: 900;
  line-height: 0.78;
}
```

## Layout Rules

Desktop:

- Floating nav at top-left.
- Hero title centered above content.
- Hero content uses two columns:
  - Left: copy and buttons
  - Right: portrait
- Proof row uses four cards.
- Services is a white band with large title and three horizontal rows.
- Projects is a rounded dark section with carousel.

Mobile:

- Floating nav remains top-left.
- Hero stacks: title, copy, buttons, portrait, proof cards.
- Buttons become full-width.
- Proof cards become one column.
- Case strip becomes horizontal snap scrolling.
- Project carousel stacks.

Hard rules:

- No horizontal scroll.
- Buttons must have comfortable touch targets.
- Text cannot overlap images or cards.
- Keep nav above all content.

## Navigation Design

The navigation is a compact floating capsule:

- `.brand-mark`: current section label and circular dot
- `.menu-toggle`: three-line menu button
- `.section-nav`: hidden dropdown menu
- `.site-header.on-light`: switches nav to light styling over Services section
- `.site-header.menu-open`: controls dropdown visibility

Interaction:

- Hover/focus opens menu on desktop.
- Button click opens menu on mobile.
- Escape closes menu.
- Clicking outside closes menu.

## Hero Design

Hero elements:

- Data canvas: `.data-canvas`
- Soft overlay: `.hero-scanline`
- Main title: `.hero-title`
- Copy: `.hero-copy`
- Portrait: `.hero-center`, `.hero-portrait`, `.portrait-glow`
- CTAs: `.hero-actions`
- Proof row: `.proof-row`

Current content:

- H1: `Hi, I'm Pan`
- Eyebrow: `Melbourne based digital marketing and website design`
- Role: `Digital Marketing & Website Designer`
- Lead copy: keep content unless user asks.

Removed elements:

- `Digital marketing / Web design / SEO + GEO` top pill
- `Live portfolio system` top pill

Do not re-add these unless Pan asks.

Portrait behavior:

- No default up/down floating.
- It has glow pulse.
- It has desktop pointer tilt through CSS variables:
  - `--portrait-tilt-x`
  - `--portrait-tilt-y`
- Reduced motion disables animation/tilt.

## Services Design

White section:

- Background: `#f8f8f6`
- Text: dark, close to `#05060a`
- Large centered title: `Services`
- Three rows:
  - 01 Project Management
  - 02 Brand Website Design
  - 03 SEO & GEO Optimisation

This section should be clean, high-contrast, and quieter than the hero.

## Projects Design

Projects should feel like the reference site:

- Dark rounded top section
- Large `Projects` title with grey gradient
- Purple/pink gradient underline
- Main featured project card with image panel and copy panel
- Buttons/tabs use subtle glass surfaces
- Active project state uses purple border/background

Current carousel:

- Project tabs: Yangmei / Ertha Home / Content
- Main project slide track
- Nested image carousel for Yangmei
- Visual grid for Ertha Home and Content
- Footer progress and card nav

Keep the current content unless user asks to rewrite.

## About Design

About uses:

- Large centered `About` title
- Dark glass card
- Two paragraphs
- Capability list with pink glowing bullets

The title should stay centered and smaller than an oversized hero but still bold.

## Contact Design

Contact uses:

- Dark glass card
- Eyebrow `Contact`
- Main heading:
  `Want a website with stronger style, clearer data logic, and a better path to enquiry?`
- Buttons:
  - Email
  - Phone
  - LinkedIn

Keep spacing and line height controlled. Do not make the contact headline too huge.

## Motion Rules

Allowed:

- Section reveal with opacity and translateY.
- Card hover translateY.
- Image hover scale.
- Carousel translateX.
- Data canvas particles.
- Portrait pointer tilt.
- Glow pulse.

Avoid:

- Animating width/height/top/left.
- Excessive motion on every element.
- Re-enabling portrait default floating.
- Blocking user interaction during animations.

Reduced motion:

- Must respect `prefers-reduced-motion`.
- Existing CSS disables animations and reveal transforms.

## Accessibility Rules

- Keep `skip-link`.
- Keep button `aria-label`s.
- Keep image `alt` text meaningful.
- Interactive controls must remain keyboard accessible.
- Focus ring must remain visible.
- Do not remove menu `aria-expanded` updates.
- Do not rely only on hover for mobile menu.

## Responsive QA Checklist

Before delivering a UI change:

- Test desktop around `1365 x 900`.
- Test narrow desktop around `1074 x 1262`.
- Test mobile around `390 x 844`.
- Check `document.documentElement.scrollWidth <= clientWidth`.
- Open and close nav menu.
- Check Services nav light mode.
- Check project carousel controls.
- Check image carousel controls.
- Check contact buttons.

## Cache Busting

After changing `styles.css` or `script.js`, update query params in `index.html`:

```html
styles.css?v=YYYYMMDD-N
script.js?v=YYYYMMDD-N
```

Current version: `20260702-27`
