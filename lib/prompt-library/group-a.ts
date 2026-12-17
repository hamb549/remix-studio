import { definePrompt } from "./types";

export const GROUP_A = [
  definePrompt({
    id: "tidal-title",
    name: "Tidal Title",
    category: "Hero",
    summary:
      "A calm editorial hero where giant serif lines rise like a tide over a slow moving horizon.",
    tags: ["editorial", "serif", "kinetic type", "architecture"],
    free: true,
    prompt: `Build a single-page hero called "Tidal Title" for a coastal architecture studio. Output clean React + Tailwind (or plain HTML, CSS and JS) that runs with no image or video assets.

CONCEPT
A gallery-white hero with the patience of a tide table. Three oversized serif lines rise from a clipped mask, while a thin horizon wave moves almost imperceptibly behind them. Calm, warm, expensive.

LAYOUT AND SECTION ORDER (top to bottom)
1. Top bar, 64px, sticky: wordmark "Tidal / Studio" left; links Work, Practice, Journal, Contact right; 15px.
2. Hero stage, min-height 100svh, 12-column grid with 32px gutters, 48px side padding. Eyebrow at row 1. Headline block at rows 2-4, left aligned: "Tides" / "that build" / "slowly." Sub-line under it on the right, max 34ch, plus one pill CTA "Start a project".
3. Bottom strip inside the hero: three small facts (Est. 2011, 14 coastal homes, Lisbon + Comporta) separated by hairlines.

COLOURS (exact)
Sand #F2EDE3 page; Ink #12110F text; Sea #1F4D46 links and wave fill; Coral #E2603F primary button; Mist #D9D2C4 hairlines and wave back layer.

TYPOGRAPHY
Display: Fraunces, weights 400 and 600, via Google Fonts. Body: Manrope, weights 400 and 600, via Google Fonts. Eyebrow and labels: Manrope 600, uppercase.

TYPE SIZES (desktop -> mobile)
H1: clamp(64px, 11vw, 150px), line-height 0.88, letter-spacing -0.04em, weight 400. Eyebrow: 13px / 18px, letter-spacing 0.18em. Sub: 18px / 30px. Buttons: 15px / 44px. Facts: 13px / 20px.

MOTION AND TIMING
- Load: each H1 line starts inside an overflow-hidden wrapper at translateY(110%) and rises to 0, 900ms cubic-bezier(0.16, 1, 0.3, 1), stagger 90ms, first delay 120ms.
- Eyebrow and sub fade up 16px, 600ms ease-out, delay 420ms and 520ms.
- Horizon: two inline SVG wave paths translateX from 0 to -4% and back over 7s and 11s, ease-in-out, infinite alternate; no blur filters.
- CTA arrow nudges 4px right on hover, 180ms ease-out.

INTERACTION
Pointer movement updates two CSS variables (--mx, --my) inside requestAnimationFrame with lerp 0.08; these shift a soft radial gradient behind the headline by at most 16px. Keyboard focus shows a 2px Sea outline offset 3px on every link and button.

MOBILE BEHAVIOUR (below 768px)
Single column, 20px side padding, H1 clamps to 48-64px. Hide the side links; keep only the wordmark and a 44px menu button that opens a full-width sheet. Sub-line moves under the headline. Wave amplitude halves. Keep all tap targets at least 44px and use overflow-x: clip on the page.

OUTPUT RULES
Semantic landmarks, real copy (no lorem ipsum), prefers-reduced-motion disables all transforms and loops, 60fps by animating only transform and opacity.`,
  }),
  definePrompt({
    id: "lantern-hero",
    name: "Lantern Hero",
    category: "Hero",
    summary:
      "A late-night bakery hero lit by one warm lantern glow that follows the pointer.",
    tags: ["dark", "spotlight", "pointer", "serif"],
    free: true,
    prompt: `Build a single-page hero called "Lantern Hero" for a late-night sourdough bakery called "Ember & Rye". Output React + Tailwind or one self-contained HTML file with CSS and JS.

CONCEPT
A midnight storefront with one warm light. The page is nearly black, and a soft lantern glow follows the pointer across a deep serif headline and a floating menu card. It should feel like peeking through a bakery window at 11pm.

LAYOUT AND SECTION ORDER (top to bottom)
1. Notice bar, 40px: "Fresh loaves leave the oven at 10pm. Pre-order until 6pm." centered, 13px.
2. Header, 72px: wordmark left, links Menu, Story, Find us, Order right, pill button "Reserve a loaf".
3. Hero, min-height 92svh, two columns: left 58% with eyebrow "Open till midnight", H1 "Baked / after dark.", 38ch paragraph and two buttons ("Pre-order" solid, "See tonight's menu" text with arrow); right 42% holds a tilted menu card with three items and prices. A radial spotlight sits behind everything and tracks the pointer.

COLOURS (exact)
Night #0B0B0D background; Cream #F5E9D6 text; Amber #F2A65A glow and primary button; Crust #6B4A2F borders and card fill; Smoke #1B1B20 card surface.

TYPOGRAPHY
Display: Bodoni Moda, weights 500 and 700, Google Fonts. Body: DM Sans, weights 400 and 500, Google Fonts. Prices and labels use DM Mono 500.

TYPE SIZES (desktop -> mobile)
H1: 124px / 0.92, letter-spacing -0.02em, weight 500; at 768px 84px; at 390px 56px. Eyebrow: 13px / 18px, letter-spacing 0.2em, uppercase. Body: 18px / 30px. Menu items: 17px / 26px. Buttons: 15px / 48px.

MOTION AND TIMING
- Spot: on pointer move the glow center eases toward the cursor with lerp 0.07 inside requestAnimationFrame; radius 460px; amber at 26% opacity fading to transparent at 70%.
- Lantern pulse: the glow's core scales 1 to 1.04 and back over 4.5s ease-in-out infinite, while the card lifts from translateY(24px) and rotate(-2deg) to rest in 900ms cubic-bezier(0.16, 1, 0.3, 1).
- H1 lines stagger up from a mask, 800ms, delay 100ms and 190ms.
- Primary button hover fills from Crust to Amber over 220ms ease-out; text color flips to Night.

INTERACTION
Buttons are real links. The floating menu card tilts toward the pointer by at most 4deg on each axis (CSS variables updated in the same rAF loop). On touch or when the pointer leaves, the glow glides to 70% x, 35% y and holds. Respect prefers-reduced-motion: freeze the glow and show everything in its final position.

MOBILE BEHAVIOUR (below 768px)
Single column; header shows wordmark and only the "Pre-order" button, other links move into a 44px menu sheet. H1 56px, body 16px / 27px. The menu card stacks under the copy, full width, no tilt. Glow radius drops to 280px. Page uses overflow-x: clip and 20px side padding.

OUTPUT RULES
No images required: build the card and grain texture with CSS. Use semantic HTML, include focus-visible rings in Amber, and keep animation to transform and opacity.`,
  }),
  definePrompt({
    id: "sundial-studio",
    name: "Sundial Studio",
    category: "Landing page",
    summary:
      "A cinematic landing page for an architecture film studio, built on slow reveals and a live timecode.",
    tags: ["cinematic", "scroll reveal", "timecode", "agency"],
    free: true,
    prompt: `Build a one-page landing site called "Sundial Studio" for an architecture film studio. Output a production-ready React + Tailwind page or a single HTML file with vanilla JS.

CONCEPT
Architecture films shown like a gallery exhibition: limestone paper, quiet serif type, one wide cinematic frame, and a running timecode that reminds you that light is always moving. Slow, confident, never busy.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 76px sticky on limestone: "Sundial" wordmark, links Films, Studio, Process, Journal, and a dark pill "Commission a film".
2. Hero: 100svh. A wide 16/9 "film frame" built from layered CSS gradients (sky #B9CBD3, concrete #CFC7B9, shadow #2A2823) with a 3px inset border, a live timecode in the corner (00:00:12:04), and a centered H1 under it: "Space, filmed slowly."
3. Statement section: two-column intro, serif pull line left and 2 paragraphs right, 120px vertical padding.
4. Selected work: three project cards in a 3-column grid. Each card has a 4/5 gradient still, title, location, year, and a "Watch film" underline.
5. Process rail: four numbered steps (Listen, Walk, Frame, Cut) on a horizontal line with a brass dot that moves on scroll progress.
6. Quote band: full-width charcoal with a single cream serif sentence and small attribution.
7. Footer CTA: "Have a building worth watching?" plus email link and fine-print row.

COLOURS (exact)
Limestone #EDE8DD background; Charcoal #1A1916 text and dark bands; Brass #B8894A accents, dots and progress; Sky #B9CBD3 hero still; Concrete #CFC7B9 card stills; Paper #F7F3EB text on dark.

TYPOGRAPHY
Display: Instrument Serif, weight 400, Google Fonts. Body and UI: Inter, weights 400, 500, 600. Timecode: IBM Plex Mono 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
Hero H1: 96px / 0.95, letter-spacing -0.02em; tablet 68px; mobile 44px. Section titles: 56px / 1.0 desktop, 34px mobile. Statement serif: 34px / 1.25. Body: 17px / 30px. Labels and meta: 13px / 20px, letter-spacing 0.08em uppercase. Buttons: 15px / 46px.

MOTION AND TIMING
- Reveals: IntersectionObserver threshold 0.18 adds an in-view class. Elements go opacity 0 -> 1 and translateY 28px -> 0 in 700ms cubic-bezier(0.22, 1, 0.36, 1); children stagger 100ms.
- Hero still: background-position shifts 0% -> 6% over 8s ease-in-out alternate, like a slow camera drift.
- Timecode: JS increments frames at 24fps and shows HH:MM:SS:FF; use a monospace tabular width so it never jitters.
- Cards: hover scales the still 1.04 over 700ms cubic-bezier(0.22, 1, 0.36, 1) while title underline draws left to right in 260ms.
- Process line: brass dot translateX follows section scroll progress with requestAnimationFrame and lerp 0.1.

INTERACTION
Nav links smooth-scroll to sections with 76px offset. "Commission a film" opens mailto. Focus-visible rings use Brass. All motion stops under prefers-reduced-motion and the timecode freezes at 00:00:00:00.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav collapses to wordmark + 44px menu button + pill CTA icon. Hero frame is 4/5 instead of 16/9, H1 44px. Work grid becomes one column with 40px gaps; process rail becomes vertical with dots on the left; quote type 28px. Disable background drift to save battery. No horizontal overflow.

OUTPUT RULES
No external images or video files: every "still" is a layered CSS gradient composition with grain via an inline SVG noise data URI under 1KB. Real copy only.`,
  }),
  definePrompt({
    id: "moss-mercury",
    name: "Moss & Mercury",
    category: "Landing page",
    summary:
      "A playful plant subscription landing page with a nonstop ticker, swaying leaves and a bright split hero.",
    tags: ["playful", "ticker", "botanical", "conversion"],
    free: true,
    prompt: `Build a bright, playful plant-subscription landing page called "Moss & Mercury". Output React + Tailwind or one HTML file with CSS and a little JS.

CONCEPT
A weekend market stall in website form: cream paper, deep moss green, a tomato-red sticker accent, and oversized friendly sans type. Plants sway, a ticker never stops, and the offer is plain and honest.

LAYOUT AND SECTION ORDER (top to bottom)
1. Sticky ticker bar, 36px tall, Moss background, Cream text: "FREE DELIVERY OVER $60  /  POT MATCHING INCLUDED  /  PLANTS THAT SURVIVE REAL LIFE" repeating, 22s linear infinite.
2. Nav, 72px: "Moss & Mercury" with a small leaf mark, links Shop, How it works, Journal, and a pill "Choose a plant".
3. Split hero, 86svh: left copy (eyebrow "Plants for real homes", H1 "A little wild, delivered.", 1 sentence, email-style CTA "Build my box"); right an SVG plant in a pot built from simple shapes with three swaying leaves and a rotating sticker badge "14-day happiness promise".
4. Ticker divider rotated -2deg between hero and plans.
5. Plans: three cards "Small", "Medium", "Jungle" with $18 / $29 / $44 per month, plant count, one-line description, most popular ribbon on Medium. Professional, not pushy.
6. How it works: three numbered steps in a row with hand-drawn style circles.
7. Testimonial band: two quote cards, Moss text on Cream, names as initials only.
8. Final CTA card with Tomato button "Start with Small" and a small no-tricks note.

COLOURS (exact)
Cream #FBF6EA background; Moss #2E4B3A primary text and ticker; Butter #F3E8B5 hero blob and card highlight; Tomato #E4572E primary CTA; Ink #162019 body copy; Leaf #6FA36B leaf shapes.

TYPOGRAPHY
Display: Bricolage Grotesque, weights 600 and 800, Google Fonts. Body: Work Sans, weights 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 88px / 0.94, letter-spacing -0.035em, weight 800; mobile 50px. Section H2: 46px / 1.02; mobile 32px. Plan price: 44px / 1.0. Body: 17px / 29px. Buttons: 15px / 48px, radius 999px. Small labels: 13px / 18px, letter-spacing 0.08em uppercase.

MOTION AND TIMING
- Plant leaves: each leaf rotates -3deg to 3deg around its base transform-origin, 5.5s, 6.2s and 7s, ease-in-out infinite alternate, staggered 300ms.
- Sticker badge: rotates 0 -> 360deg over 18s linear infinite.
- Hero on load: copy fades up 20px in 600ms ease-out; plant scales 0.94 -> 1 in 900ms cubic-bezier(0.34, 1.56, 0.64, 1); delay 150ms.
- Cards reveal on scroll with 600ms ease-out and 110ms stagger. Hover lifts a plan card -6px with a 4px hard Moss shadow in 180ms ease-out.
- Tomato CTA: background circle grows from bottom-left on hover over 320ms ease-out.

INTERACTION
Plan CTA buttons set a data attribute and scroll to the final CTA card, updating its label to the chosen plan. All buttons are real anchors. Use focus-visible outline in Tomato. Under prefers-reduced-motion, stop the ticker, leaf sway and rotation and show static leaves.

MOBILE BEHAVIOUR (below 768px)
20px side padding; nav shows wordmark and CTA only. Hero stacks copy then plant (plant height 280px, max-width 80%). H1 50px. Plan cards become one column with Medium first; ticker bar stays 36px and the second divider hides. Body 16px / 27px. No overflow: clip sideways decor.`,
  }),
  definePrompt({
    id: "signal-garden",
    name: "Signal Garden",
    category: "Features",
    summary:
      "A dark bento-grid features section with live mini charts, tabbed views and a lime highlight.",
    tags: ["bento", "features", "charts", "dark"],
    free: true,
    prompt: `Build a features section called "Signal Garden" for a team analytics product. Output a React + Tailwind component page or one HTML file. It should be a complete scrollable page section, not a single card.

CONCEPT
A dark greenhouse of live signals: a deep pine background with a six-card bento grid where each tile proves one capability with a tiny animated visual instead of an icon. Acid lime is the single loud colour; everything else is calm.

LAYOUT AND SECTION ORDER (top to bottom)
1. Section heading: eyebrow "Everything in one place", H2 "Watch your product breathe.", 38ch description, one text link "Explore all features".
2. Bento grid, 12 columns, 16px gap, max-width 1200px:
   - Card A spans 7 cols x 2 rows: "Live pulse" with a large animated area chart and a value counter $48,291.
   - Card B spans 5 cols: "Alerts that explain" with three severity pills and a short sentence.
   - Card C spans 5 cols: "Cohorts" with three overlapping circle avatars and a retention bar at 64%.
   - Card D spans 4 cols: "Funnels" with four vertical bars rising in sequence.
   - Card E spans 4 cols: "Annotations" with a cursor tag "Maya" and a comment bubble.
   - Card F spans 4 cols: "Exports" with a small toggle and ticks.
3. Tab strip under the grid: Live, Weekly digest, API, with three short feature points that swap on click.
4. Closing inline CTA row: "Start a free 14-day trial" button and "No card needed" text.

COLOURS (exact)
Deep Pine #0E1F1A background; Slate #1A2E28 card surface; Line #2A413A borders; Mint #B8F2D0 primary text; Fog #8FA9A1 secondary text; Signal Lime #C7F464 highlight, chart stroke and primary button text on dark; Cream #F4F1E8 button text and headings where needed.

TYPOGRAPHY
Display: Sora, weights 600 and 700, Google Fonts. Body: Inter, weights 400 and 500. Numerals and labels: IBM Plex Mono 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H2: 64px / 1.02, letter-spacing -0.03em; tablet 46px; mobile 36px. Card title: 18px / 26px, weight 600. Card body: 15px / 24px. Big number: 44px / 46px, weight 600. Labels: 13px / 18px, uppercase, letter-spacing 0.08em. Buttons: 15px / 46px.

MOTION AND TIMING
- Cards: on first intersection, opacity 0 -> 1 and translateY 24px -> 0, 600ms cubic-bezier(0.22, 1, 0.36, 1), 70ms stagger from top-left order.
- Card A chart: the mint line draws via stroke-dashoffset from full length to 0 over 1.6s ease-out; the area fill fades in 0.8s after; the counter counts 0 -> 48,291 in 1.2s ease-out.
- Card D bars: scaleY 0.1 -> 1 with transform-origin bottom, 500ms cubic-bezier(0.34, 1.56, 0.64, 1), stagger 80ms.
- Hovering any card raises its border to rgba(199,244,100,0.45) and translates it -3px over 200ms ease-out.
- Live dot pulses scale 1 -> 1.6 and opacity 1 -> 0 over 1.8s ease-out infinite.

INTERACTION
Tabs are real buttons with aria-selected; the panel crossfades 200ms and swaps the three points. Charts are static SVG rebuilt with CSS custom properties, except the counter uses requestAnimationFrame. Under prefers-reduced-motion set all values to their final state.

MOBILE BEHAVIOUR (below 768px)
Grid becomes one column with 12px gap; all cards span full width and min-height 180px. H2 36px. Hide the horizontal tab strip's overflow by making it scrollable with hidden scrollbar, full-width. Chart strokes run at half speed only if visible, otherwise draw immediately. 20px side padding, no horizontal overflow.`,
  }),
  definePrompt({
    id: "three-lanterns",
    name: "Three Lanterns",
    category: "Pricing",
    summary:
      "A warm pricing page with an animated billing toggle, flipping prices and a raised middle plan.",
    tags: ["pricing", "toggle", "faq", "conversion"],
    free: true,
    prompt: `Build a pricing page section called "Three Lanterns" for a creative-workspace subscription. Output React + Tailwind or one HTML file.

CONCEPT
Pricing made friendly: three clear lanterns of light on warm paper. The middle plan is the obvious choice, yearly billing is a single sliding toggle, and prices flip like a departures board when billing changes. No dark patterns, no fake countdowns.

LAYOUT AND SECTION ORDER (top to bottom)
1. Header: eyebrow "Simple pricing", H2 "Pick the lantern that fits.", 44ch description, billing toggle Monthly / Yearly with a small "Save 20%" pill.
2. Plan grid, 3 equal cards, max-width 1120px, 24px gap. Solo $12/mo, Studio $29/mo, House $68/mo (yearly prices shown as $9.60, $23.20, $54.40). Each card: plan name, one line, price with "/month", four feature rows with check icons, CTA button. Studio is raised and uses the Plum surface with Cream text.
3. Comparison strip: four rows Compare limits (Projects, Seats, Version history, Support) in a 4-column grid under the cards, on desktop only.
4. FAQ: four native details-style rows with smooth open/close (Workspace changes, Cancel anytime, Annual billing, Team seats).
5. Closing CTA line: "Not sure yet? Try Solo free for 14 days." with a link.

COLOURS (exact)
Paper #FAF7F0 background; Ink #111110 text; Amber #FFB347 primary CTA and toggle knob; Plum #4B2E4F highlighted card; Sage #DDE7D5 check badges and soft fills; Stone #6F6A60 secondary text; Line #E5DED2 borders.

TYPOGRAPHY
Display: Space Grotesk, weights 600 and 700, Google Fonts. Body: DM Sans, weights 400 and 500, Google Fonts. Price numerals: Space Grotesk 600 with font-variant-numeric: tabular-nums.

TYPE SIZES (desktop -> mobile)
H2: 60px / 1.02, letter-spacing -0.03em; mobile 36px. Plan name: 22px / 28px. Price: 52px / 52px, weight 700; suffix 15px. Body: 16px / 26px. Feature rows: 15px / 24px. Buttons: 15px / 48px. Labels and pills: 13px / 18px.

MOTION AND TIMING
- Toggle: 64px x 36px track; knob 28px moves translateX 0 -> 28px in 260ms cubic-bezier(0.22, 1, 0.36, 1); active label weight changes immediately.
- Price flip: on billing change, old value exits translateY(-8px) opacity 0 in 140ms ease-in, new value enters translateY(8px) -> 0 opacity 0 -> 1 in 220ms ease-out; numbers use tabular-nums so width never jumps.
- Cards reveal 620ms ease-out, 100ms stagger. Hover raises a card translateY(-4px) in 200ms ease-out.
- FAQ answer opens by animating grid-template-rows 0fr -> 1fr over 300ms cubic-bezier(0.22, 1, 0.36, 1) and rotating the plus 45deg.
- Highlighted card has a thin Amber top border that shimmers once every 6s (background-position sweep 900ms, paused otherwise).

INTERACTION
Toggle works with click and Left/Right arrow keys, aria-pressed on the options. FAQ rows are buttons with aria-expanded. CTA buttons trigger an inline "Plan selected: Studio / Yearly" confirmation chip for 2 seconds. Reduced motion: no flips or shimmer; switch values instantly.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Header stacks with toggle under the description. Cards become a single column in the order Studio, Solo, House; Studio keeps its highlight. Hide the comparison strip on mobile. Price 44px. FAQ rows are full-width 44px minimum touch targets. No horizontal scroll.

OUTPUT RULES
No fake testimonials, no "limited time" copy, no external assets. Real semantic headings and buttons throughout.`,
  }),
  definePrompt({
    id: "afterglow-cta",
    name: "Afterglow CTA",
    category: "CTA",
    summary:
      "A full-bleed closing CTA with orbiting aurora blobs, a giant marquee word and a magnetic button.",
    tags: ["cta", "aurora", "magnetic", "marquee"],
    free: true,
    prompt: `Build a closing call-to-action section called "Afterglow CTA" for a small creative studio. Output React + Tailwind or a single HTML file that could be dropped at the bottom of any landing page.

CONCEPT
The last slide of a great pitch: near-black, three soft colour blobs drifting like an afterglow, one huge line of type, and one magnetic button that leans toward your cursor. It should make people click before they realise they moved the mouse.

LAYOUT AND SECTION ORDER (top to bottom)
1. Full-bleed section, min-height 82svh, centered content, overflow hidden, position relative.
2. Background layer: three blurred radial blobs (orange, violet, cyan) at 34% opacity, plus a giant outlined word "GLOW" in the back at 22vw, 8% opacity, slowly drifting.
3. Foreground: eyebrow "One slot open for Q1", H2 "Make it / glow." (two lines, centered), 46ch sub-line, email input pill + magnetic button "Start a project", reassurance line "Replies within one working day" with a tiny green dot. Success state swaps the pill for "Thanks. Check your inbox." and a drawn checkmark.

COLOURS (exact)
Obsidian #0A0A0C background; Warm White #FFF7ED headline; Orange #FF7A45 blob one and button; Violet #8B5CF6 blob two; Cyan #22D3EE blob three and dot; Muted #A7A29A secondary text.

TYPOGRAPHY
Display: Unbounded, weights 600 and 700, Google Fonts. Body and form: Inter, weights 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H2: 116px / 0.92, letter-spacing -0.04em, weight 700; tablet 76px; mobile 52px. Eyebrow: 13px / 18px, uppercase, letter-spacing 0.18em. Sub: 18px / 30px. Input and button: 16px / 56px. Reassurance: 13px / 18px. Giant back word: 22vw / 0.8, outlined with -webkit-text-stroke 1px rgba(255,247,237,0.3).

MOTION AND TIMING
- Blob drift: each blob moves on its own closed path using translate and scale keyframes, 14s, 18s and 22s, ease-in-out infinite alternate, blur 90px.
- H2 load: each line rises from translateY(100%) inside an overflow-hidden wrapper, 900ms cubic-bezier(0.16, 1, 0.3, 1), stagger 110ms.
- Button sheen: a diagonal white gradient sweeps left to right across the button every 3.2s, 700ms ease-out, rest at 2.5s, opacity 0.35.
- Button hover: scale 1.03 over 180ms ease-out; active scale 0.98 over 90ms.
- Success: the form collapses to 0 width in 260ms ease-in and the check path draws with stroke-dashoffset 0 in 420ms ease-out after a 100ms delay.

INTERACTION
Magnetic button: on pointermove within 140px of the button, translate it up to 10px toward the cursor using requestAnimationFrame and lerp 0.15; ease back to 0 when the pointer leaves. Form validates email locally, never reloads. Enter submits. On touch, no magnetic effect. prefers-reduced-motion: static blobs, no marquee or sheen, direct state change.

MOBILE BEHAVIOUR (below 768px)
20px side padding, H2 52px, sub 16px / 27px. Form stacks vertically: email input 52px full width, button 52px full width. Blob blur reduces to 60px, giant back word 34vw. No horizontal scroll; use overflow hidden on the section.`,
  }),
  definePrompt({
    id: "constellation-footer",
    name: "Constellation Footer",
    category: "Footer",
    summary:
      "A dark oversized footer where links connect like stars and a huge wordmark crops at the bottom.",
    tags: ["footer", "canvas", "constellation", "oversized type"],
    free: true,
    prompt: `Build a website footer called "Constellation Footer" for a motion design studio called "Orbit". Output React + Tailwind or a single HTML file with one canvas.

CONCEPT
A footer that feels like looking up at night: deep night ink, a slow constellation of tiny dots and lines drawn on a canvas behind the content, and an oversized ORBIT wordmark cropped by the bottom edge. Useful, memorable, restrained.

LAYOUT AND SECTION ORDER (top to bottom)
1. Footer wrapper, padding-top 96px, relative, overflow hidden, background Night.
2. Top row: left "Let's make something that moves." 46px serif/sans mix with an underlined email link; right a newsletter field "Email address" + arrow button, 320px wide. Hairline below.
3. Middle grid: four columns. Studio (Work, About, Journal, Contact), Services (Brand motion, Title sequences, 3D, Sound), Elsewhere (Instagram, Vimeo, Behance, LinkedIn), Contact (email, phone, city). Links 15px, Dust colour, hover to Star.
4. Giant wordmark: "ORBIT" at 21vw, weight 700, letter-spacing -0.06em, line-height 0.75, centered, margin-bottom -0.16em so it is cropped by the bottom of the footer. Each letter is its own span.
5. Legal row above the wordmark bottom or overlaid at the left/right: "© 2026 Orbit Studio" and "Privacy · Terms".

COLOURS (exact)
Night #0C0D11 background; Star #F2F0EA text and wordmark; Comet #9CB8FF link hover and canvas lines; Dust #6A6F82 secondary text; Line #1E2028 hairlines.

TYPOGRAPHY
Display wordmark: Syne, weight 800, Google Fonts. Headings and links: Manrope, weights 500 and 700, Google Fonts. Labels and legal: IBM Plex Mono 400, Google Fonts.

TYPE SIZES (desktop -> mobile)
Top line: 46px / 1.08, letter-spacing -0.02em; mobile 30px. Column titles: 13px / 18px uppercase, letter-spacing 0.12em. Links: 15px / 26px. Newsletter input: 15px / 48px. Legal: 13px / 20px. Wordmark: 21vw / 0.75.

MOTION AND TIMING
- Canvas constellation: 60 dots drifting at 8-16px per second; each frame connect pairs closer than 130px with 1px lines at alpha (1 - distance/130) * 0.35 in Comet. Dots drift off edges and wrap. Cap devicePixelRatio at 2.
- Reveal: top row and columns fade up 20px, 600ms ease-out on intersection, 80ms stagger.
- Wordmark hover: each letter lifts translateY(-6px) and back with 40ms stagger and 260ms ease-out; letter colour warms to Comet.
- Link hover: underline grows from 0 to 100% in 220ms ease-out; arrow nudges 3px right.

INTERACTION
Canvas listens for pointer: nearby dots (within 160px) connect to the cursor with a brighter line. Newsletter submit shows "You're in." text for 2s. On prefers-reduced-motion: draw one static constellation frame and skip all rAF; no hover lifts.

MOBILE BEHAVIOUR (below 768px)
24px side padding. Top row stacks: sentence first, newsletter full width below. Middle grid becomes 2 columns with 28px row gap; Contact spans both. Wordmark 27vw. Canvas dot count halves to 30 and connection distance 90px. Canvas sits absolute inset 0 with pointer-events none; ensure text has z-index 1. No horizontal scroll.

OUTPUT RULES
No external libraries; canvas code in a single useEffect or script with cleanup on unmount. Accessible nav landmarks, real links.`,
  }),
  definePrompt({
    id: "northstar-console",
    name: "Northstar Console",
    category: "SaaS",
    summary:
      "A light, crisp SaaS landing page with a floating product window whose chart and views animate in.",
    tags: ["saas", "product mockup", "light", "dashboard"],
    free: true,
    prompt: `Build a one-page SaaS landing site called "Northstar Console" for an operations platform. Output React + Tailwind or one HTML file.

CONCEPT
Quiet confidence. A near-white page with a single cobalt accent, a crisp product window that floats above the fold, and copy that promises clarity rather than revolution. Think airport signage, not spaceship.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px, translucent white with blur: blue star-mark logo + "Northstar", links Product, Solutions, Pricing, Docs, Log in text link, Cobalt pill "Book a demo".
2. Hero, two columns 52/48, max-width 1200px, padding 96px top: left eyebrow "Operations, finally legible", H1 "Every moving part, on one calm screen.", 2-line sub, email pill with "Book a demo" button + "Watch 2-min tour" text link; right the product window card, tilted 1.5deg, with a fake browser bar, sidebar, three stat chips, an animated blue area chart and a toast "Route B cleared 4 min early" sliding in.
3. Logo cloud: "Trusted by teams moving 2M+ orders a month" and six text wordmarks in Fog, single row, wraps on mobile.
4. Three alternating feature rows (text left / visual right, then swap): "Live inventory", "Exception alerts", "Monday-ready reports". Each visual is a simple CSS/SVG card with one clear animation.
5. Metrics band on Midnight background: 38% fewer escalations, 6.4h saved per week, 99.98% uptime in Cobalt numerals.
6. Pricing teaser card: "Starts at $240/month" with link to pricing.
7. Closing CTA strip: "See your operations clearly." + demo button.

COLOURS (exact)
Fog #F5F6F8 background; White #FFFFFF cards; Midnight #0F172A headings and metrics band; Slate #475569 body; Cobalt #2F5BFF primary actions and chart; Sky #DCE8FF chart fill and chips; Green #12B76A success indicators; Line #E2E8F0 borders.

TYPOGRAPHY
Display and body: Plus Jakarta Sans, weights 400, 500, 600, 700, Google Fonts (use for headings and UI). Secondary body: Inter, weight 400, Google Fonts. Labels and data: IBM Plex Mono 500.

TYPE SIZES (desktop -> mobile)
H1: 68px / 1.03, letter-spacing -0.035em, weight 700; tablet 52px; mobile 38px. Section H2: 44px / 1.08; mobile 30px. Hero sub: 18px / 30px. Body: 16px / 27px. Stat chip value: 28px / 1.0. Labels: 13px / 18px, letter-spacing 0.06em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING
- Product window: enters opacity 0, translateY 28px, rotate 2.4deg -> rotate 1.5deg, 900ms cubic-bezier(0.16, 1, 0.3, 1); then floats translateY -8px to 0 over 6s ease-in-out infinite alternate.
- Chart: path draws with stroke-dashoffset over 1.3s ease-out starting at 400ms; area fill fades in 500ms after. A highlight dot pulses at the latest point every 2s.
- Toast: slides in from translateX(24px) + opacity 0 at 1.2s, 380ms cubic-bezier(0.34, 1.56, 0.64, 1); stays 2.4s; exits 240ms ease-in; loops every 6s.
- Feature rows: reveal opacity + translateY 24px, 650ms ease-out, 100ms stagger.
- Logo cloud: grayscale Fog words; hover to Slate in 160ms.

INTERACTION
Visits a small tab switch inside the product window (Overview / Routes / Alerts) that swaps the chart dataset and stat chips with 220ms crossfade. All links keyboard reachable. Reduced motion: no float, toast stays visible, chart final.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows logo and "Book a demo" button only; links move to a 44px menu sheet. Hero stacks copy, then product window at full width with tilt removed, chart height 160px. Logo cloud becomes a 2-row wrapped flex. Feature rows stack visual under copy. Metrics band becomes one column with 32px gaps. No sideways scroll.`,
  }),
];
