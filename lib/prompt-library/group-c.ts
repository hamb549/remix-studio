import { definePrompt } from "./types";

export const GROUP_C = [
  definePrompt({
    id: "wayline-travel",
    name: "Wayline Travel",
    category: "Travel",
    summary:
      "A slow-travel planner landing page with an animated route drawing across a stylised map.",
    tags: ["travel", "svg path", "map", "serif"],
    free: true,
    prompt: `Build a landing page called "Wayline Travel" for a small-group slow-travel company that plans rail-and-coast trips. Output React + Tailwind or one HTML file.

CONCEPT
The romance of a route map on a café table: sand-coloured paper, deep ocean blue, a coral route line that draws itself between four pins, and a big warm serif headline. Calm, curious, human - no discount badges or countdown timers.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Wayline" wordmark with a small compass mark, links Trips, How it works, Journal, and a pill "Plan my trip".
2. Hero, two columns 50/50, padding 88px top: left eyebrow "Small groups · 8 people max", H1 "Go the long way.", 42ch sub-line, primary button "Find a route" and secondary link "Browse trips"; right a map card (white, radius 24px): a stylised coastline shape built from SVG paths on pale blue, four pins (Lisbon, Seville, Tangier, Chefchaouen) and a dashed coral route connecting them with a small train icon moving along the path.
3. Featured trips: three cards with 4/3 gradient art, trip name, "9 days · 6 stops", price from $2,480, and a "View route" link. Hover raises the card and draws an underline.
4. How it works: three steps in a row (Pick a rhythm, We handle the moving parts, Travel light) with numbered circles.
5. Itinerary sample: a vertical timeline on the left with four stops and times, paired with a short testimonial card on the right.
6. Closing CTA card on Ocean background with "Next departures: April & September" and a Sun button.

COLOURS (exact)
Sand #F1E7D7 background; Ocean #0E4D64 headings, map coastline and CTA band; Sun #F4B942 primary buttons and pins; Coral #E56B4A route line and accents; Ink #14232A body text; Sea #CFE3E8 map water; Card #FFFDF8 cards; Muted #6B7A7E secondary text.

TYPOGRAPHY
Display: Gloock, weight 400, Google Fonts. Body and UI: DM Sans, weights 400, 500, 700, Google Fonts. Labels: IBM Plex Mono 400, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 104px / 0.92, letter-spacing -0.025em; tablet 68px; mobile 46px. Section H2: 50px / 1.04; mobile 32px. Trip name: 26px / 1.1. Body: 17px / 29px. Labels: 13px / 20px, letter-spacing 0.08em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING
- Route draw: the dashed SVG path uses stroke-dasharray 8 10 and animates stroke-dashoffset from 600 to 0 over 2.2s cubic-bezier(0.22, 1, 0.36, 1) on load; the line fades in with it. A small train dot follows the path using getPointAtLength at 80px per second, looping with a 600ms pause at the end.
- Pins: pop in scale 0.6 -> 1.08 -> 1 with a 180ms stagger starting at 500ms; each pin has a soft pulse ring around it every 3s (scale 1 -> 1.8, opacity 0.5 -> 0).
- Map card floats translateY -8px -> 0 over 7s ease-in-out infinite alternate.
- Trip cards reveal 650ms ease-out, 110ms stagger; hover lifts -6px with shadow over 220ms ease-out and gradient art scales 1.04 in 500ms.

INTERACTION
Hovering a pin shows a small label pill with the city and nights. Clicking a trip card sets the route map to that trip's simplified path and updates the pin labels using a 500ms crossfade. Buttons are real anchors/links. prefers-reduced-motion: route is fully drawn, train and pins are static, no floats.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Hero stacks copy then map card full width; map height 300px, pins scale 0.85, H1 46px. Featured trips become a horizontal snap carousel (card width 82vw) with hidden scrollbar; trip grid stays inside the carousel without page overflow. Steps stack vertically. Itinerary timeline and testimonial stack. CTA band padding 40px.`,
  }),
  definePrompt({
    id: "maison-rive",
    name: "Maison Rive",
    category: "Fashion",
    summary:
      "A fashion lookbook landing page whose hero opens like two curtain panels on a full-bleed editorial image.",
    tags: ["fashion", "curtain reveal", "lookbook", "editorial"],
    free: true,
    prompt: `Build a fashion lookbook landing page called "Maison Rive" for a Paris-based atelier showing a 12-piece spring collection. Output React + Tailwind or one HTML file.

CONCEPT
A runway curtain opening. Ivory paper, black ink, oxblood and gold accents, and a full-bleed hero whose two oxblood curtain panels slide apart on load to reveal a CSS-gradient editorial image (a figure suggested with soft shapes, no photos needed). Elegant, restrained, a little theatrical.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 64px, ivory with hairline: "Maison Rive" centered in spaced serif; left links Collection, Atelier; right links Journal, Account, Shopping bag (0).
2. Hero, 100svh, overflow hidden: full-bleed editorial backdrop built from layered CSS gradients (#E4C7C1 blush, #6E1F2A oxblood, #B79A5B gold, #111111 shadows) with a subtle grain; two curtain panels (each 50vw, oxblood with vertical gradient folds via repeating-linear-gradient) sit on top and slide outward on load. Overlaid content: top-left "Spring / Summer 26", bottom-left H1 "Cut for the long evening.", bottom-right "View the 12 looks" link with arrow.
3. Manifesto: two-column section, 40px serif statement left and short paragraphs right.
4. Collection: asymmetric grid of six looks (2 large, 4 small) where each card has gradient art, look number 01-06, name and fabric. Hover reveals a second gradient and a "See details" line via clip-path.
5. Quote band on Noir with ivory serif quote and small gold rule.
6. Atelier strip: two columns, a warm gradient image block and copy about hand finishing.
7. Newsletter and footer on Ivory with oversized serif "Rive" cropped at the bottom.

COLOURS (exact)
Ivory #F2EEE8 background; Noir #111111 text, footer and dark bands; Oxblood #6E1F2A curtains and primary buttons; Blush #E4C7C1 hero gradient; Gold #B79A5B rules, hover accents; Pearl #DFD7CC card gradient; Muted #6F655E secondary text.

TYPOGRAPHY
Display: Cormorant Garamond, weights 400 and 600, Google Fonts. Body and UI: Jost, weights 300, 400, 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 112px / 0.9, letter-spacing -0.02em, weight 400; tablet 76px; mobile 50px. Section H2: 54px / 1.0; mobile 34px. Manifesto serif: 40px / 1.2; mobile 28px. Body: 16px / 28px. Look numbers and labels: 13px / 20px, letter-spacing 0.14em uppercase. Buttons: 14px / 48px, letter-spacing 0.06em.

MOTION AND TIMING
- Curtain reveal: panels start translateX(0) and hold 250ms, then left panel goes to -100% and right panel to 100% over 1.2s cubic-bezier(0.77, 0, 0.18, 1) with 80ms delay between them; backdrop scales 1.08 -> 1 over 1.8s ease-out.
- H1 letters: each letter is a span that rises from translateY(100%) inside an overflow-hidden line with 40ms stagger, 700ms cubic-bezier(0.16, 1, 0.3, 1), starting at 600ms.
- Collection hover: a blurred gradient overlay wipes across the card with clip-path inset(0 0 0 100%) -> inset(0) over 520ms cubic-bezier(0.22, 1, 0.36, 1); title shifts 6px right in 240ms.
- Section reveals: fade up 24px over 700ms ease-out on intersection.
- Oversized footer word "Rive": translatesY 30px -> 0 as it enters view, 700ms ease-out.

INTERACTION
"View the 12 looks" smooth-scrolls to the collection. Look cards are links opening a detail placeholder. Nav "Shopping bag (0)" toggles a small note "Your bag is empty." for 2s. Keyboard focus uses 2px Oxblood outlines. prefers-reduced-motion: curtains are already open, no letter or hover wipes; static cards.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav collapses to a 44px menu button on the left, centered wordmark, and bag icon on the right. Curtains become two stacked panels that slide up and down off screen in 900ms. H1 50px at bottom-left with the "View looks" link above it. Collection becomes one column with large cards for looks 01 and 04 and two-up for the rest. Manifesto stacks. Footer word 32vw. No horizontal scroll; use overflow hidden on hero and footer.`,
  }),
  definePrompt({
    id: "pulseboard",
    name: "Pulseboard",
    category: "Dashboard",
    summary:
      "A dark analytics dashboard with counting KPIs, a drawn area chart, animated donut and a live events table.",
    tags: ["dashboard", "charts", "dark", "data"],
    free: true,
    prompt: `Build a dark analytics dashboard screen called "Pulseboard" for a subscription analytics product. Output React + Tailwind or one HTML file with SVG charts and small JS. It should look like a real app screen, not a landing page.

CONCEPT
A calm control room: graphite surfaces, one mint signal colour, generous spacing and legible numerals. Data appears with purpose - numbers count up once, the main chart draws its line, the donut fills - then everything holds still so it is easy to read.

LAYOUT AND SECTION ORDER (left to right, top to bottom)
1. Left rail, 64px wide on desktop: square logo mark "P", four icon buttons (Overview active, Funnels, Customers, Settings) and an avatar at the bottom.
2. Top bar, 64px: page title "Overview", search input "Search metrics", date range pill "Last 30 days", bell icon, avatar "MK".
3. KPI row, four equal cards: Monthly recurring revenue $84,200 (+8.4%), Active accounts 1,284 (+3.1%), Churn 2.1% (-0.4%), Trial to paid 18.6% (+1.2%). Each card has label, big value, delta pill and tiny sparkline.
4. Main grid: left 2/3 "Revenue pulse" area chart card (SVG, 7-day grid, mint line, gradient fill, dots on hover, legend Monthly / Annual); right 1/3 "Plan mix" donut card with three segments (Starter 46%, Growth 38%, Scale 16%) and a centre total "1,284".
5. Bottom grid: left 2/3 "Recent events" table with five rows (Account, Plan, Event, Amount, Time) and status pills; right 1/3 "Activity" feed with three items and a "Live" pulsing dot.

COLOURS (exact)
Slate #0F1115 page; Panel #171A21 cards; Raise #1D212A hover and inputs; Line #262A34 borders; Text #E9ECF2 primary; Muted #8D95A5 secondary; Mint #5EEAD4 primary chart, active states and positive pill; Violet #A78BFA donut segment; Amber #FBBF24 warning pill and donut segment; Rose #FB7185 negative pill.

TYPOGRAPHY
UI: Inter, weights 400, 500, 600, 700, Google Fonts. Numbers, labels and timestamps: JetBrains Mono, weights 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
Page title: 22px / 28px, weight 600. KPI value: 32px / 36px, weight 600, tabular-nums. KPI label: 13px / 18px, letter-spacing 0.04em uppercase. Card title: 16px / 24px, weight 600. Body and table: 14px / 22px. Pills and small labels: 13px / 18px. Buttons and tabs: 13px / 40px.

MOTION AND TIMING
- KPI counters: count from 0 to final value over 900ms ease-out with 90ms stagger; churn counts down from 3.0 to 2.1 so the improvement reads clearly. Values use tabular-nums.
- Main chart: line path stroke-dashoffset from length to 0 over 1.1s ease-out; area fill opacity 0 -> 1 in 600ms after; grid lines static.
- Donut: stroke-dashoffset animates from full circumference to each segment's share over 1s cubic-bezier(0.22, 1, 0.36, 1), starting at top (-90deg); centre total counts up.
- Sparklines: draw in 700ms ease-out.
- Live dot in Activity pulses scale 1 -> 1.6 and opacity 1 -> 0 over 1.8s infinite.
- Row hover fills Raise in 140ms; button hover border lightens to Line 2.

INTERACTION
Date range pill opens a small menu (Last 7 days, Last 30 days, Last 90 days); choosing one updates the KPI values, chart path and table amounts with a 220ms crossfade. Chart shows a vertical crosshair and tooltip following the pointer, computed from pointer x mapped to the seven points. Tabs in left rail switch active state only (other screens can be placeholders). Search filters table rows live. prefers-reduced-motion: all values final, no pulse, tooltips still work.

MOBILE BEHAVIOUR (below 768px)
Left rail becomes a bottom tab bar fixed at the bottom, 56px tall, four icons only. Top bar hides search; keeps title and date pill (44px tall). KPI cards become a 2-column grid with 12px gap and value 24px. Main grid stacks: chart card first (height 220px), donut second. Table becomes card rows with account + amount on top and event + time below; hide the last column. Activity feed stacks last. Page bottom padding 80px for the tab bar. No horizontal scroll.`,
  }),
  definePrompt({
    id: "field-notes-quarterly",
    name: "Field Notes Quarterly",
    category: "Editorial",
    summary:
      "A longform editorial article page with a reading progress hairline, drop cap, pull quote and footnotes.",
    tags: ["editorial", "longform", "reading", "serif"],
    free: true,
    prompt: `Build an editorial longform article page called "Field Notes Quarterly" for an independent print and digital magazine. Output React + Tailwind or one HTML file.

CONCEPT
A beautifully set essay you want to read slowly: warm paper, ink serif body text at a generous measure, quiet rust accents, a reading progress hairline at the top, and marginal notes on wide screens. It should feel like a well-made print quarterly that happens to move.

LAYOUT AND SECTION ORDER (top to bottom)
1. Reading progress bar: fixed at the very top, 2px tall, rust fill scaleX from 0 to 1 mapped to article scroll progress.
2. Masthead, 64px: "Field Notes Quarterly" centered in small caps, Issue 12 left, Subscribe right; hairline below.
3. Article header, centred, max-width 820px, padding 72px top: issue tag "Essay · Issue 12 · 9 min read", H1 "The Quiet Craft of Looking Twice", deck 60ch, byline row with initials avatar, author name and date.
4. Hero image: full-width 21/9 CSS gradient landscape (rust sky, moss hills, paper mist) with a caption below in mono 13px.
5. Article body, max-width 680px, centered: opening paragraph with a 3-line drop cap; three subheads; one pull quote that spans wider than the measure in 40px italic serif with a rust left rule; one inline figure (CSS bar chart of "Hours spent looking" with caption); and two superscript footnote refs.
6. Margin notes on screens wider than 1200px: two short notes positioned in the right gutter with a thin connecting line and a marker dot.
7. Footnote list at the end in 14px with a hairline above.
8. Next issue card: "Issue 13: The Repair Issue" with a "Read the letter" link; footer.

COLOURS (exact)
Paper #F4EFE6 background; Ink #1A1815 body and headings; Rust #B4492A progress bar, links, rules and drop cap; Moss #4E5A3A chart and hero hills; Mist #E7DCCB hero sky and figure fills; Rule #D8D0C2 hairlines; Muted #6B6257 captions and meta.

TYPOGRAPHY
Display and pull quotes: Playfair Display, weights 400 and 700 italic, Google Fonts. Body: Source Serif 4, weights 400 and 600, Google Fonts. Labels, captions, footnotes and mono: IBM Plex Mono 400, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 72px / 1.0, letter-spacing -0.02em; tablet 52px; mobile 38px. Deck: 21px / 32px. Body: 19px / 33px; mobile 17px / 30px. Drop cap: 78px / 0.8, float left, weight 700, colour Rust. Subhead: 24px / 1.2, weight 600, sans-free (Playfair 700). Pull quote: 40px / 1.2 italic; mobile 28px. Captions: 13px / 20px. Footnotes: 14px / 24px.

MOTION AND TIMING
- Progress bar: on scroll, translate/scaleX updates inside requestAnimationFrame using article scroll progress; use transform-origin left; no transition so it tracks precisely.
- Header on load: issue tag fades in 400ms; H1 words rise from a mask 800ms cubic-bezier(0.16, 1, 0.3, 1) with 35ms stagger; deck and byline fade up 16px, 600ms ease-out with 120ms delay.
- Hero image reveals with clip-path inset(0 0 12% 0) -> inset(0) and scale 1.06 -> 1 over 1.1s cubic-bezier(0.22, 1, 0.36, 1) on intersection.
- Pull quote: rust rule scales Y 0 -> 1 over 500ms ease-out; quote fades up 20px with it.
- Inline figure bars grow scaleY 0 -> 1 from the bottom over 700ms cubic-bezier(0.22, 1, 0.36, 1), 80ms stagger.
- Footnote refs: superscript button hover shows a small paper tooltip above with the note text in 14px, in 180ms ease-out.

INTERACTION
Footnote refs are buttons that toggle a tooltip and also scroll to the matching footnote on click; footnote list items have a back-link "↑" that returns to the ref. Pull quote can be selected and copied. Complete reading shows a subtle "You reached the end" divider before Next issue. prefers-reduced-motion: no masks or reveals; everything visible in place; tooltips still toggle.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Masthead shows short name "Field Notes" and Subscribe link. H1 38px, deck 18px / 29px. Body 17px / 30px. Hero image becomes 4/5, not 21/9. Drop cap 64px. Pull quote breaks out to full width with 28px type. Hide margin notes. Inline figure scrolls horizontally inside its card with hidden scrollbar if needed, no page overflow. Footnotes 14px / 25px.`,
  }),
  definePrompt({
    id: "velocity-titles",
    name: "Velocity Titles",
    category: "Motion",
    summary:
      "A kinetic title-sequence studio page where stacked words slide, flash and loop like a film opening.",
    tags: ["motion", "kinetic type", "title sequence", "loop"],
    free: true,
    prompt: `Build a motion-design studio landing page called "Velocity Titles" for a studio that makes film and TV title sequences. Output React + Tailwind or one HTML file.

CONCEPT
The page is the showreel. On near-black, three stacked words "MAKE / IT / MOVE" perform a looping title sequence with masked slides, horizontal stretches, tiny flash frames and beat-synced colour swaps to acid lime. Everything is typography and timing; no video files.

LAYOUT AND SECTION ORDER (top to bottom)
1. Minimal nav, 64px: "Velocity / Titles", links Work, Studio, Process, and an outlined pill "Brief us".
2. Hero, 100svh, overflow hidden: centered stage with three 13vw lines "MAKE", "IT", "MOVE" in heavy sans, each inside an overflow-hidden line box. Behind them: a thin 1px acid-lime crosshair that snaps to different positions on each loop beat. Bottom row: left "Title sequences · Film & streaming · Since 2018", right "Reel 2026 — 01:12".
3. Ticker: black strip with white outlined text "TITLE DESIGN  /  MAIN TITLES  /  END CRAWLS  /  BROADCAST PACKAGE" moving 14s linear infinite.
4. Reel grid: six project tiles (3x2) with kinetic gradient CSS art and titles, hover scales tile and reveals project type.
5. Services list: four rows with big numerals 01-04 (Main titles, Episode opens, Brand films, Sound-led opens), hover turns row text acid lime and shifts x 8px.
6. Closing CTA band with giant "ROLL CAMERA." and button "Start a title".

COLOURS (exact)
Black #050505 background; White #FAFAFA type; Acid #D8FF3E primary accent, crosshair and hover; Hot #FF3B6B secondary flash; Chrome #C7C9D1 outlined text and meta; Panel #101010 tiles.

TYPOGRAPHY
Display: Archivo Black, weight 400, Google Fonts, uppercase, letter-spacing -0.03em. Body and UI: Space Grotesk, weights 400, 500, 700, Google Fonts. Labels and ticker: Space Mono 700, Google Fonts.

TYPE SIZES (desktop -> mobile)
Hero lines: clamp(72px, 13vw, 200px) / 0.82; mobile clamp(56px, 19vw, 96px). Section H2: 64px / 0.92; mobile 40px. Row service title: 40px / 1.0 desktop, 26px mobile. Body: 16px / 27px. Labels: 13px / 18px, letter-spacing 0.1em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING (5.2s loop)
- 0.0s: line 1 slides in from translateX(-105%) to 0 in 500ms cubic-bezier(0.76, 0, 0.24, 1); at the same time the crosshair snaps to 22% x with a 120ms step.
- 0.22s: line 2 rises from translateY(105%) to 0 in 520ms cubic-bezier(0.16, 1, 0.3, 1).
- 0.44s: line 3 slides in from translateX(105%) to 0 in 560ms cubic-bezier(0.76, 0, 0.24, 1), and the word briefly stretches scaleX(1.12) then settles in 180ms.
- 0.9s: all lines hold; crosshair moves to 68% y in 100ms steps; a 60ms Hot flash bar (full width, 8px tall) sweeps top to bottom at 1.1s.
- 1.5s to 3.4s: lines idle with tiny translateY jitter of ±2px on each 0.8s beat; "MOVE" colour flips White -> Acid at 1.7s and back at 2.9s.
- 3.8s: lines exit right in staggered masked slides over 420ms, stagger 70ms, cubic-bezier(0.76, 0, 0.24, 1).
- 4.4s to 5.2s: empty black with crosshair; loop restarts.
Use CSS keyframes or a small JS timeline; all timings in multiples of 20ms. On hover over the stage, pause the loop with animation-play-state: paused (or a paused flag) and show "PAUSED" in the corner.

INTERACTION
Clicking the hero stage toggles pause/play; keyboard Space does the same when hero is focused. Reel tiles: hover/focus scales 1.03 in 260ms cubic-bezier(0.22, 1, 0.36, 1) and art shifts background-position 0 -> 100% over 800ms ease-out. Service rows shift text x 8px and colour to Acid over 180ms. prefers-reduced-motion: show a static composition of the three words with the crosshair, no loop, no ticker movement, no flashes.

MOBILE BEHAVIOUR (below 768px)
Hero lines 19vw, stacked with 0.86 line-height, padding 16px. Crosshair static. Bottom labels stack left; hide "Reel 2026 — 01:12". Reel grid becomes one column with 16px gaps, tiles 16/10. Service rows 26px with numerals inline. Ticker 20s. No horizontal overflow; each hero line box uses overflow hidden and the ticker wrapper overflow hidden.`,
  }),
  definePrompt({
    id: "loop-parade",
    name: "Loop Parade",
    category: "Motion",
    summary:
      "A motion reel gallery with two rows of project cards parading in opposite directions and pausing on hover.",
    tags: ["motion", "marquee", "reel", "gallery"],
    free: true,
    prompt: `Build a motion-design reel page called "Loop Parade" for an independent animator. Output React + Tailwind or one HTML file with CSS marquee rows and a lightbox.

CONCEPT
A playful street parade of loops: cream paper, black type, tangerine and cobalt cards marching in two opposite rows. Hovering a card pauses its row, lifts the card and reveals the project title; clicking opens a full-screen loop view with a big close button. Bright, rhythmic, zero video files: each card preview is a CSS animation.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Loop Parade" wordmark with a small loop spirograph mark; links Reels, About, Rate card; pill "Hire me".
2. Header, padding 72px top: eyebrow "Selected loops 2024-2026", H1 "Small films that never end.", 40ch sub-line; right-aligned stats "24 loops · 6 clients · 0 stock footage".
3. Marquee gallery: two rows, row A scrolling left, row B scrolling right. Each row contains 6 cards (duplicate the set once for a seamless loop). Card is 320x220px (mobile 240x170px), radius 20px, with a CSS-animated art panel (orbiting dot, pulsing rings, sliding stripes, etc.), a bottom strip with title and category. 20px gaps. Cards have hover/focus pause of the whole row.
4. Featured loop spotlight: a wide 21/9 card with a larger CSS animation and a short case-study line, plus "Open case study" link.
5. Services list: four rows (Brand loops, Social cuts, Title cards, Sound-reactive) with prices from $900.
6. Footer CTA: "Give your next launch a loop." email button.

COLOURS (exact)
Cream #F1EEE6 background; Ink #141414 text and footer; Tangerine #FF6B2C card art and primary buttons; Cobalt #2E5BFF card art and links; Butter #FFE9A8 card art; Mist #D9E4FF card art; White #FFFFFF card labels on art.

TYPOGRAPHY
Display: Syne, weights 600 and 800, Google Fonts. Body and UI: DM Sans, weights 400, 500, 700, Google Fonts. Labels: Space Mono 400, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 88px / 0.96, letter-spacing -0.035em, weight 800; tablet 60px; mobile 40px. Section H2: 48px / 1.03; mobile 30px. Card title: 17px / 24px, weight 600. Card category: 13px / 18px. Body: 16px / 27px. Labels: 13px / 18px, letter-spacing 0.08em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING
- Row A: translateX from 0 to calc(-50% - 10px) over 32s linear infinite. Row B: translateX from calc(-50% - 10px) to 0 over 38s linear infinite. Use a duplicated list so the jump is invisible.
- Hover or focus-within on a row sets animation-play-state: paused and is not restarted when leaving.
- Card hover: translateY -6px and scale 1.02 in 240ms cubic-bezier(0.22, 1, 0.36, 1); its art animation speeds up from its base duration to 1.4s.
- Art animations: orbiting dot 4s linear infinite; pulsing rings 2.8s ease-out infinite; sliding stripes 3.2s linear infinite; each uses transform/opacity only.
- Header load: H1 lines rise from masks in 800ms cubic-bezier(0.16, 1, 0.3, 1), 90ms stagger.

INTERACTION
Clicking or pressing Enter on a card opens a lightbox dialog: cream overlay fades in 200ms, card art scales from 0.92 -> 1 in 320ms cubic-bezier(0.34, 1.56, 0.64, 1), title and description below, close button 44px top-right; Escape closes; focus is trapped then returned. Rows remain paused while the lightbox is open. prefers-reduced-motion: rows do not move (overflow-x auto with snap), art animations static, lightbox opens without scale.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows wordmark and "Hire me" pill. H1 40px. Cards 240x170px with 14px gaps; rows keep moving at 26s and 30s, and a swipe does not fight page scroll because the wrapper uses overflow hidden and touch-action: pan-y. Header stats move under the sub-line. Services rows stack. Lightbox is full-screen. No horizontal page overflow.`,
  }),
  definePrompt({
    id: "beacon-ops",
    name: "Beacon Ops",
    category: "SaaS",
    summary:
      "An incident-response SaaS landing page with a live status timeline that resolves itself on a loop.",
    tags: ["saas", "incident", "timeline", "dark"],
    free: true,
    prompt: `Build a SaaS landing page called "Beacon Ops" for an incident-response tool used by on-call engineering teams. Output React + Tailwind or one HTML file.

CONCEPT
Calm during the outage. A night-navy page with a beacon amber accent and a live incident timeline that walks itself from "Investigating" to "Resolved" in a loop, proving the product in five seconds. Serious, legible, a little dramatic.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Beacon Ops" with a pulse-dot mark, links Product, Integrations, Pricing, Docs, and a pill "Start free".
2. Hero, two columns 52/48, padding 88px top: left eyebrow "Incident response for small teams", H1 "When it breaks, everyone sees the same truth.", 44ch sub-line, email CTA pill "Start a free trial" + link "See a live timeline"; right the incident card: dark panel with header "#482 Payments API latency", severity pill "SEV-2", and a vertical timeline of four events (Detected 09:41, Acked by Priya 09:42, Mitigated 09:52, Resolved 10:04) with status dots and mini duration labels. A toast at the bottom says "Postmortem drafted automatically".
3. Metrics strip: 4 numbers (4 min median ack, 62% faster resolution, 99.98% uptime, 40+ integrations).
4. Three feature cards: "One timeline for everyone", "Escalation that actually calls", "Postmortems in one click".
5. Integration grid: nine text chips (Slack, PagerDuty, GitHub, Datadog, Linear, Statuspage, Jira, Opsgenie, Sentry) wrapping in a 3x3 grid with border hairlines.
6. Closing CTA band: "Your next incident deserves a calmer room." + button.

COLOURS (exact)
Night #0B1220 background; Panel #111B2E cards; Slate #1E293B borders and chips; Ice #E6F1FF headings; Steel #A9B7CE body; Beacon #FFB020 warnings, primary buttons and pulse dot; Cyan #38BDF8 links and resolved state; Green #34D399 success pills.

TYPOGRAPHY
UI and headings: Manrope, weights 400, 500, 600, 800, Google Fonts. Labels, timestamps and data: IBM Plex Mono 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 64px / 1.05, letter-spacing -0.03em, weight 800; tablet 46px; mobile 34px. Section H2: 42px / 1.08; mobile 28px. Incident title: 16px / 24px. Timeline time: 13px / 18px mono. Body: 16px / 27px. Metric value: 36px / 1.0. Labels: 13px / 18px, letter-spacing 0.06em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING
- Incident loop, total 8s when the card is in view: at 0ms the first event is active with a Beacon pulse ring (scale 1 -> 1.8, opacity 0.6 -> 0, 1.6s infinite) and severity pill says "Investigating". At 1800ms event 2 activates and a thin Cyan progress line grows down 25%; at 3600ms event 3 activates, line grows to 75%; at 5400ms event 4 activates, status flips to "Resolved" in Green and the toast slides up 10px with 300ms ease-out. Hold until 8000ms, then fade the timeline events back to 0 and restart.
- Active row: background lightens to Slate and dot scales 1.2 in 220ms ease-out; non-active rows are Steel at 55% opacity.
- Card float: translateY -6px -> 0 over 7s ease-in-out infinite alternate.
- Counters: metrics count up over 900ms ease-out on first intersection.
- Card tilt: pointer move over the hero art tilts it ±5deg using CSS variables with lerp 0.1.

INTERACTION
Hovering the incident card pauses the loop and shows a "Paused" dot. Clicking an event row jumps the loop to that step. Integration chips are buttons that toggle a selected border in Cyan. Email form validates locally. prefers-reduced-motion: show the final resolved state statically, no pulse or tilt.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows wordmark and "Start free" only. Hero stacks copy then incident card full width; H1 34px. Timeline timestamps stay in 13px mono and rows wrap cleanly. Metrics become a 2x2 grid with 24px value. Integration chips wrap in two columns. CTA band stacks. No horizontal overflow; card tilt disabled on touch.`,
  }),
  definePrompt({
    id: "atelier-loom",
    name: "Atelier Loom",
    category: "E-commerce",
    summary:
      "A made-to-order knitwear landing page with fanned product cards and colour swatches that re-dye the garment in a circle wipe.",
    tags: ["ecommerce", "swatches", "clip-path", "knitwear"],
    free: true,
    prompt: `Build a landing page called "Atelier Loom" for a made-to-order knitwear studio. Output React + Tailwind or one HTML file with product colour state.

CONCEPT
Tactile and warm: oat paper, cocoa ink, sage and clay. In the hero, three knitted garment cards fan out like a hand of cards, and clicking a colour dot re-dyes the featured card with a circular clip-path wipe. A slow fabric ticker and honest made-to-order copy make it feel small-batch, not mass-produced.

LAYOUT AND SECTION ORDER (top to bottom)
1. Announcement ticker, 34px: "MADE TO ORDER IN 10 DAYS  /  NATURAL YARNS  /  FREE REPAIRS FOR LIFE" on Cocoa, Cream text, 20s linear infinite.
2. Nav, 68px: "Atelier Loom" wordmark, links Knitwear, Yarns, Made to order, Journal, cart icon with count.
3. Hero, two columns 54/46, padding 72px top: left eyebrow "Small-batch knitwear", H1 "Knit to keep, not to replace.", 40ch sub-line, two CTAs ("Shop sweaters" solid, "How it's made" text); right product stage: three cards fanned (-6deg, 0deg, 6deg, offset 40px each) with CSS knit texture via repeating-linear-gradient; featured card title "The Everyday Sweater", price $190, four colour dots (Oat #EFE6DA, Sage #A9B79A, Clay #C97B5A, Cocoa #3E2A20), size selector S M L XL, button "Add to bag".
4. Fabric ticker divider rotated 2deg.
5. Craft story: two-column text with a large CSS woven texture block and three bullet facts (peruvian highland wool, 12-gauge knit, hand-finished seams).
6. Made to order: three steps (Choose colour, We knit, Ships in 10 days) with numbered circles.
7. Reviews strip: three quote cards with initials and star rows.
8. Newsletter card: "First look at new colours" with email input and button.

COLOURS (exact)
Oat #EFE6DA background; Cocoa #3E2A20 headings, ticker and primary buttons; Sage #A9B79A swatch and accents; Clay #C97B5A swatch and sale accents; Ink #1D1713 body text; Cream #FBF7F0 cards; Line #DED2C3 borders; Muted #7A6B5F secondary text.

TYPOGRAPHY
Display: Fraunces, weights 500 and 600, Google Fonts. Body and UI: Manrope, weights 400, 500, 700, Google Fonts. Labels and prices: IBM Plex Mono 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 92px / 0.94, letter-spacing -0.035em; tablet 62px; mobile 42px. Section H2: 50px / 1.02; mobile 32px. Product title: 28px / 1.15. Price: 20px / 1.0 mono. Body: 16px / 28px. Labels and chips: 13px / 20px, letter-spacing 0.06em uppercase. Buttons: 15px / 50px.

MOTION AND TIMING
- Card fan on load: back cards start translateY(40px) rotate(0deg) opacity 0, then settle to their fan positions and opacity 1 over 900ms cubic-bezier(0.16, 1, 0.3, 1), 90ms stagger; featured card is last.
- Colour swap: the new colour layer is revealed with clip-path: circle(0% at var(--dot-x) var(--dot-y)) -> circle(140% at same point) over 520ms cubic-bezier(0.22, 1, 0.36, 1); the old layer sits underneath; dots get a 2px Cocoa ring with 160ms fade.
- Knit texture: repeating-linear-gradient 6px stripes; subtle translateY 0 -> 6px over 9s ease-in-out infinite alternate to suggest weave.
- Ticker 20s linear; pauses on hover.
- Buttons: hover fills from Clay into Cocoa (background-position sweep 260ms); active scales 0.98 in 90ms.
- Reviews reveal 600ms ease-out, 80ms stagger.

INTERACTION
Colour dots are radio buttons with aria-checked; choosing one updates the featured card colour, price stays $190, and a small label shows the colour name. Size selector S/M/L/XL as pill radio group (default M). Add to bag updates cart count with a 300ms bump and shows a toast "The Everyday Sweater · Sage · M added." Small screens show a sticky bottom "Add to bag" bar. prefers-reduced-motion: no fan animation, colour swaps instantly, no texture drift.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows wordmark and cart icon only. Hero stacks copy, then product stage 340px tall with cards scaled 0.82 and offset 28px. H1 42px. Colour dots 44px touch targets. Size pills 44px tall. Craft and steps stack. Reviews become a horizontal snap strip. Sticky bottom bar 64px appears after scrolling past buy box, padding-bottom accounted for. No horizontal overflow.`,
  }),
];
