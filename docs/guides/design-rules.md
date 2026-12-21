# Omorphia design rules (full text)

Read this for UI, styling and showcase work. [`guide.md`](../../guide.md) holds the one-line summary of each rule. These rules apply to what you write or change. Do not restyle untouched work to match them.

## Banned looks and required choices

These rules apply to every new app, page, feature, component, showcase change and redesign. They are the first thing a reviewer checks. An agent that ships a banned look has failed the task, even if the code works.

Every rule has a test. Apply the test to your output before delivery and report the result in the design audit (see the guide, Report).

### 1.1 Banned looks

Do not produce any of these. Each one marks output as generated without a design decision behind it.

| ID | Banned | Rule | Do this instead |
|---|---|---|---|
| B1 | **Arrows on every button** | An arrow icon is allowed only on an action that moves the user to a different page or to the next step of a flow. At most one arrow per view. Never put one on Save, Cancel, Submit, Delete or in-page actions. | Text-only `ui-button`. Use `icon` only when the icon adds meaning the label lacks. |
| B2 | **Little dots between words** | No middle dots (`·`), bullets (`•`) or slashes as separators in metadata rows, nav, footers or taglines. | Use spacing (`--ui-space-*`), separate columns, or line breaks. |
| B3 | **Overusing eyebrows** | An eyebrow is the small label above a heading. Allowed at most once per page, only when it names a category the heading does not (for example "Changelog"). Never above every section. Never repeat the heading's words. | Start with the heading. |
| B4 | **One italic word in the headline** | No single word in a different style, weight, font or italic inside a heading. | One style per heading. Put emphasis in the wording. |
| B5 | **Sparkle icons** | No sparkles, stars, magic-wand icons or ✨ for "AI" features or decoration. | Name the feature by what it does ("Summarize", "Draft reply") with a functional icon or none. |
| B6 | **Everything in a card** | A card is for one self-contained, repeatable or openable object (a project, an invoice, a member). Never wrap a page section, a heading with copy, a form, or a whole layout in a card. No card inside a card. | Group with spacing and type scale (R7). At most one hairline divider between groups. |
| B7 | **The word "Quiet"** | Do not use "quiet", "quietly" or "quietness" in any copy, comment or file name. | Describe the specific property in plain words. |
| B8 | **Numbered sections** | No `01 / 02 / 03` labels, "Step 1" badges or counters on landing sections, feature lists or cards. | Numbers only where order is functional (`ui-stepper`, instructions) or where the number is data. |
| B9 | **Pulsing green dots** | No pulsing, glowing or animated status dots. No green "live", "online" or "available" dot as decoration. | A static `.ui-status` indicator with a text label, only when it reflects a state the app actually checked. |
| B10 | **Blurry glows behind the hero** | No blurred gradient blobs, radial glows, aurora backgrounds, glass halos or glowing shadows. | A flat `var(--ui-bg)` surface. Let the product and the headline carry the hero. |
| B11 | **Instrument Serif** | Do not use Instrument Serif, or a similar trendy display serif used as a headline accent. | `var(--ui-font)` for all text. A serif is allowed only when the user's written brand brief requires it, and then for whole headings, never one word. |
| B12 | **Colored left borders** | Do not author a colored `border-left` stripe on cards, callouts, quotes, list items or alerts. | Use the documented `.ui-alert` variants for alerts. For any other emphasis use `var(--ui-accent-soft)` as a background, or a leading icon. Note: `.ui-alert` itself carries a tinted leading rule. It is the one library primitive that does. Do not copy the pattern to other elements. |
| B13 | **Three icon cards in a row** | No row of three (or any N) identical blocks of icon, title and one sentence. | Show the product. Enlarge the main feature (R6) and list the others as plain text of lower weight. |
| B14 | **Pills above the headline** | No badge or pill ("New", "v2 is here", "Now in beta") above a hero headline. | Put announcements in the nav, the changelog, or the page body. |
| B15 | **The word "Real"** | Do not use "real", "really" or "real-world" as an intensifier or a credibility claim ("real results", "built for real teams"). | State the measurable fact. Where latency matters, name it ("updates within 200 ms") or say "live". |
| B16 | **Made up stats** | Never invent numbers, percentages, user counts, ratings, uptime, logos, testimonials or "10x faster" claims. Every figure must come from the user, a cited source, or the product's own data. | Leave it out, or ask the user. Placeholder data in a demo must be obviously sample data and never presented as a claim. |
| B17 | **Two word sentences** | No fragment runs such as "Fast. Simple. Yours." or "Build. Ship. Scale." No two-word sentences in headlines, subheads or buttons' supporting copy. | One specific sentence with a subject, a verb and an object (R8). |
| B18 | **Sections fading on a scroll** | No scroll-triggered fade, slide or scale reveals on sections, cards or text (no IntersectionObserver reveals, no AOS-style libraries, no parallax). All content is visible at load. The static `.ui-page-fade` bottom gradient is a different primitive and is not covered by this rule. | Show content immediately. Animate only feedback (R19). |
| B19 | **Dithering** | No dither, noise, grain, halftone or pixelated gradient textures, backgrounds or images. | Flat token surfaces. |

### 1.2 Required design choices

Follow all of these. Each is a rule, a reason, and a check.

**R1. Delete filler badges.**
Remove "New", "Beta", "Pro", "AI-powered", trend arrows and count badges that carry no decision. Check: if removing the badge loses no information the user needs, delete it. Keep `.ui-badge` only for data: state, plan, count the user must act on.

**R2. Drop redundant labels.**
Say each thing once. No section titled "Settings" under a page titled "Settings". No visible label that repeats the placeholder. No tooltip that repeats the button text. No "Click here", "Section:" or "Feature:" prefixes. The `label` attribute on Omorphia controls is the accessible name and may stay when the visible text is shown elsewhere. Icon-only controls must keep their `label`.

**R3. Mono only where needed.**
Use `var(--ui-font-mono)` only for code, identifiers, hashes, file paths, keyboard shortcuts (`ui-shortcut`, `.ui-kbd`, `ui-code-block`) and values the user must copy exactly. Never for headings, buttons, navigation, labels, body copy or atmosphere.

**R4. Use a design system.**
Build with Omorphia elements and tokens (and Modernimal when chosen, see Design direction below). Do not hard-code a value that has a token:

- color: `--ui-bg`, `--ui-surface`, `--ui-surface-2`, `--ui-surface-3`, `--ui-text`, `--ui-text-muted`, `--ui-text-faint`, `--ui-accent*`, `--ui-border`
- spacing: `--ui-space-1` to `--ui-space-8` (4, 8, 12, 16, 24, 32, 48, 64 px)
- radius: `--ui-radius-sm` (5 px), `--ui-radius` (7 px), `--ui-radius-lg` (9 px)
- type: `--ui-text-xs` to `--ui-text-3xl`
- motion: `--ui-duration-fast`, `--ui-duration`, `--ui-duration-enter`, `--ui-duration-slow`, `--ui-duration-exit`

Verify token names in `src/css/tokens.css` at your pinned ref before using them. A one-off value needs a stated reason.

**R5. Show the actual product.**
The hero and feature sections show the working interface: live Omorphia elements in a representative state, or a screenshot of the running app. Not abstract art, stock photos, gradient mockups, empty device frames or illustrations of a UI. If the product does not exist yet, build the actual screen first. Check: could a visitor tell what the product does from the image alone?

**R6. Enlarge the main feature.**
Each page has one primary feature or screen. Give it the largest area, at least twice the area of any secondary item, and place it first. Secondary features are smaller and lower in weight. No grid of equal tiles.

**R7. Group with spacing.**
Related items sit close, unrelated groups sit apart. Use the spacing scale and keep the gap between groups at least twice the gap inside a group (for example `--ui-space-3` inside, `--ui-space-6` or more between). Do not use borders, cards or background fills to create groups that spacing can create.

**R8. Make headlines specific.**
A headline names what the product does or what the user gets, with a concrete noun and verb. Test: could this headline sit on a competitor's page unchanged? If yes, rewrite. Bad: "Build better, faster." Good: "Date pickers, selects and dialogs as native custom elements." No slogans, no fragments (B17).

**R9. Emphasize the CTA.**
One primary action per view, as `<ui-button variant="primary">`. Everything else is `secondary` or `subtle`. In a hero use `size="lg"`. The primary button has the highest contrast and the most surrounding space on the page, and no other element matches its weight. Label it with a verb and an object ("Start free trial", "Save changes"), never "Submit" or "Learn more" alone.

**R10. Add an accent colour.**
Choose one accent, get the user's approval, and make it editable later. Use it only for the primary action, focus, selected or active state, and key data. Define it through `--ui-accent`, `--ui-accent-hover`, `--ui-accent-contrast` and `--ui-accent-soft`, for both dark and light themes, on the smallest scope that needs it (see `docs/guides/theme-tokens.md`). Check contrast of text on the accent. No accent gradients. This is an app-level choice and does not change Omorphia's neutral library defaults.

**R11. Keep icons consistent.**
One icon set (Lucide through `ui-icon`), one `size` per context, one `stroke` width, outline style only. No emoji as icons. No mixing of filled and outline icons. Check that every icon name exists in `src/js/icon-data.js` or is registered. Do not put an icon on every list item or heading.

**R12. Remove embellishments.**
Delete anything that carries no information and performs no function: gradients, glows, extra shadows, decorative lines, patterns, floating shapes, emoji, ornaments. Final pass: remove one more thing and check that nothing was lost.

**R13. Inner radius = outer radius − padding.**
For nested rounded shapes, inner radius equals outer radius minus the padding between them, never below zero. Example with tokens: an outer `--ui-radius-lg` (9 px) with 4 px padding gives an inner radius of 5 px, which is `--ui-radius-sm`. In CSS: `border-radius: calc(var(--ui-radius-lg) - var(--ui-space-1))`. When padding is larger than the outer radius, the inner radius is 0.

**R14. Improve text contrast.**
Body text: at least 4.5:1 against its background. Large text (24 px, or 18.66 px bold, and up) and icons, control borders and focus indicators: at least 3:1. Check both themes. Use `--ui-text` for primary content, `--ui-text-muted` for secondary, `--ui-text-faint` only for tertiary hints. Never dim text with `opacity`. Check text on images and on accent fills explicitly.

**R15. Wrap headlines properly.**
Headings use `text-wrap: balance`. Paragraphs use `text-wrap: pretty`. No single-word last lines on headings. No manual `<br>` to force wraps. Headline width about 20 to 28 characters per line (`max-width` in `ch`), body copy 60 to 75 characters. Check at 320 px, 390 px and desktop widths. A headline that needs more than three lines on desktop or five on mobile is too long: shorten the words.

**R16. Align by eye, not pixels.**
Measured alignment is the start, not the end. Check at actual size and adjust by 1 to 2 px where the eye disagrees: icons beside text (align to the cap height, not the box), play and chevron glyphs (shift toward the visual center), large headings (their side bearing makes them look indented), mixed font sizes on one line (share a baseline). Do not leave an alignment because the box model says it is equal.

**R17. Use tabular numbers.**
Set `font-variant-numeric: tabular-nums` on any number that changes or lines up: tables, prices, timers, counters, stats, dates, times, pagination. Right-align numeric columns. Use proportional figures only in running prose. (The time pickers in `src/css/` already do this.)

**R18. Add loading states.**
Every asynchronous action and view has a loading, an empty and an error state:

- action in flight: `<ui-button loading>`; also block duplicate submits
- content loading: `<ui-skeleton>` shaped like the final layout
- short indeterminate wait: `.ui-spinner`
- known progress: `<ui-progress-ring>` or `.ui-progress`
- nothing to show: `<ui-empty-state>`
- failure: `.ui-error-text` for a field, `Omorphia.toast()` or `.ui-alert` for an operation, each with a way to retry

Show a skeleton only after about 200 ms and keep it visible at least 300 ms once shown, so it does not flash.

**R19. Animate useful feedback.**
Animate only to confirm an action, show a state change, or keep spatial continuity: the shared trigger-to-panel morph, accordion height, toast entry, a button entering `loading`, focus. Take durations from the motion tokens, animate `transform` and `opacity`, never loop, never animate for decoration, never reveal on scroll. Honor `prefers-reduced-motion` (state changes become immediate).

## Floating surfaces and borders

- Floating surfaces (menus, dropdowns, popovers, command and search panels, tooltips, drawers, date and time panels) have **no visible borders or outlines**. Use spacing, contrast, layering and restrained shadow for separation.
- Floating surfaces are opaque and theme-aware. Use `var(--ui-overlay)` and `var(--ui-overlay-text)`, never a hard-coded color. In `src/css/tokens.css` the overlay is `#0a0a0a` in the dark theme and `#fafafa` in the light theme.
- Buttons and input controls use thin, low-contrast, theme-aware border tokens: barely perceptible at rest, only slightly stronger on focus. No gray-colored border treatment.
- No directional highlights, gradient-masked edges, animated perimeter effects, illumination or glow.
- Popovers, dropdowns, select and date/time pickers reuse the shared trigger-to-surface morph. Do not add competing entrance animations.
- Accordions keep the existing grid-based height transition, its exit behavior and its reduced-motion handling.
- Respect `prefers-reduced-motion`. No animation may block opening, closing, selection or keyboard behavior.

## Design direction

For a **new app, a new feature with meaningful UI, or a substantial redesign**, have a short preference conversation before implementation. Unless the user already specified the direction, offer:

- **Modernimal (recommended):** the near-black editorial system in the Stylesheets repository. Characteristics: near-black editorial direction, approved neutral palette, restrained surfaces, readable typography, custom controls, accessible interactions, purposeful motion. Read and apply its full stylesheet, components and motion references.
- **Another Stylesheets direction:** ask which named stylesheet the user wants, then inspect that stylesheet and its related component and motion references in full.
- **Keep the existing project's style:** preserve the current visual system and use Modernimal only for decisions the user asks to change.
- **Custom direction:** use the user's written brief, references or approved examples as the design authority.

Rules:

- Do not silently choose a style. Do not ask again when the user already chose.
- Summarize the proposed direction, ask what to change, and **wait for approval** before implementing a new app or substantial UI direction.
- For a bug fix, test fix, documentation-only change or small maintenance task, do **not** run a design interview. Preserve the existing direction and proceed.
- For Modernimal-based apps, ask the user to choose or approve an **accent color** before implementation (R10 above) and provide a way to change it later. This does **not** authorize changing Omorphia's public default tokens, theming contract or component API without an explicit request.
- The rules above apply to every direction, including a custom one. A user's brief can relax a banned look only if it names that look explicitly.
