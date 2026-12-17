import { definePrompt } from "./types";

export const GROUP_B = [
  definePrompt({
    id: "murmur-ai",
    name: "Murmur AI",
    category: "AI product",
    summary:
      "A voice-AI landing page built around a breathing waveform orb that reacts when you press Talk.",
    tags: ["ai", "voice", "orb", "dark"],
    free: true,
    prompt: `Build a landing page called "Murmur AI" for a voice assistant that joins meetings and turns talk into decisions. Output React + Tailwind or one HTML file with CSS animations and small JS state.

CONCEPT
A calm listening presence. In the centre of a near-black page floats a soft orb made of three blurred colour fields, ringed by twelve waveform bars. It breathes when idle, dances when the demo is "listening", and writes a short transcript underneath like a live caption. Mysterious but friendly, not sci-fi clutter.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Murmur" with a small wave glyph, links Product, Use cases, Security, Pricing, pill "Get early access".
2. Hero, centered, min-height 94svh: the orb (360px on desktop, 220px on mobile) above an H1 "It hears the room.", 44ch sub-line, a row of three prompt chips ("Summarise the call", "Find the objection", "Draft the follow-up") and a round "Talk" button. Transcript line sits under the orb in mono type, 2 lines max.
3. Marquee strip: "MEETING NOTES  /  CUSTOMER CALLS  /  STANDUPS  /  INTERVIEWS  /  RESEARCH" in 14px mono, 26s linear infinite.
4. Three feature cards: "Joins without a bot name", "Decisions, not paragraphs", "Private by default". Each has a small CSS visual on top.
5. Demo transcript panel: a dark card with three speaker rows and a typewriter line that loops through a 6-second example.
6. Compliance strip: "SOC 2 ready · EU data residency · No training on your calls" and a closing CTA card.

COLOURS (exact)
Void #07070A background; Cloud #F4F4F8 text; Violet #8B5CF6 orb blob one; Cyan #22D3EE orb blob two and waveform bars; Rose #FB7185 orb blob three; Slate #16161D cards; Line #262631 borders; Muted #9A98A8 secondary text.

TYPOGRAPHY
Body and display: Manrope, weights 400, 500, 700, Google Fonts. Captions, transcript and labels: IBM Plex Mono 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 84px / 0.96, letter-spacing -0.035em, weight 700; tablet 60px; mobile 42px. Section H2: 44px / 1.08; mobile 30px. Sub: 18px / 30px. Transcript: 15px / 26px. Chips: 15px / 44px. Buttons: 16px / 52px. Labels: 13px / 18px, letter-spacing 0.08em uppercase.

MOTION AND TIMING
- Orb: three blurred (blur 46px) blobs inside a 1:1 circle with overflow hidden; each blob rotates around the center at 9s, 11s and 13s linear infinite; the whole orb breathes scale 1 -> 1.035 -> 1 over 4s ease-in-out infinite.
- Waveform: 12 bars, 4px wide, 10px gap; each scales Y from 0.25 to 1 -> 0.25 over 900ms ease-in-out infinite, delayed by index * 70ms. In listening state height range doubles and bar colour shifts Cyan -> Rose.
- Orb click: pressing "Talk" expands the orb ring to scale 1.12 over 320ms cubic-bezier(0.34, 1.56, 0.64, 1) and changes the transcript to a listening state.
- Transcript typewriter: types 42 characters at 28ms per character, holds 1.4s, clears, loops.
- Feature cards fade up 24px, 650ms ease-out, 100ms stagger.

INTERACTION
Prompt chips are buttons: clicking one sets the transcript text (short ack for that chip) and briefly pulses the orb. "Talk" toggles state between listening and idle; on second click it stops. Keyboard: Space/Enter toggles when the button is focused. prefers-reduced-motion: orb is static, bars frozen at varied heights, transcript swaps instantly without typing.

MOBILE BEHAVIOUR (below 768px)
20px side padding. H1 42px, sub 16px / 27px. Orb 220px centred with 40px top margin. Chips wrap into two rows with 8px gaps, each 44px tall. Feature cards single column. Marquee remains one line at 16s duration. Hide the compliance strip's small print. No horizontal overflow; use overflow hidden on hero and marquee wrapper.`,
  }),
  definePrompt({
    id: "quillstack-ai",
    name: "Quillstack AI",
    category: "AI product",
    summary:
      "A paper-warm AI research notebook landing page with sources that fly in and a typing summary.",
    tags: ["ai", "research", "typewriter", "paper"],
    free: true,
    prompt: `Build a landing page called "Quillstack AI" for a research notebook that reads across your sources and writes a cited summary. Output React + Tailwind or one HTML file.

CONCEPT
A scholar's desk, modernised: warm paper background, ink serif headlines, a highlighter-yellow accent, and one live demo card where three source cards slide in one by one, then a summary types itself with highlighted citations. Intellectual, textured, trustworthy.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Quillstack" wordmark with small stacked-paper glyph; links Product, Notebooks, Pricing, Changelog; pill button "Start free".
2. Hero, two columns 50/50, max-width 1200px, padding 88px top: left eyebrow "Your reading, connected", H1 "Read less. Know more.", 42ch sub-line, primary button "Open a notebook" and text link "See a sample"; right the demo card (white, radius 20px, soft shadow): three source pills ("Annual report.pdf", "Interview notes", "Market memo") stack in, then a summary paragraph with typewriter text and yellow highlighted names, with a citation chip "[3 sources]" at the end.
3. Feature grid, four cards in 2x2: "Ask across everything", "Citations on every claim", "Notebooks that remember", "Export to docs". Each card has a tiny CSS icon, title 18px, body 15px.
4. Workflow row: three numbered steps (Drop sources, Ask in plain words, Share the answer) on a warm strip.
5. Quote block: 32px serif quote with name as "Research lead, field team".
6. Closing CTA: paper card with "Give your next report a head start." and "Start free" button.

COLOURS (exact)
Paper #F7F3EA background; Ink #1C1B18 text; Marker #FFE066 highlight and primary button; Iris #5B5BD6 links and citation chips; Graphite #6F6B60 secondary text; Card #FFFFFF demo card; Line #E4DDCE borders.

TYPOGRAPHY
Display: Newsreader, weights 400 and 600, Google Fonts. UI and body: Inter, weights 400 and 500, Google Fonts. Source pills and citations: JetBrains Mono, weight 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 88px / 0.96, letter-spacing -0.03em; tablet 62px; mobile 42px. Section H2: 46px / 1.06; mobile 30px. Demo summary: 16px / 28px. Body: 16px / 27px. Cards title: 18px / 26px. Pills: 13px / 20px. Buttons: 15px / 48px.

MOTION AND TIMING
- Source pills: each enters opacity 0, translateY(-10px) and rotate(-2deg) -> 0 at 0ms, 300ms and 600ms, 420ms cubic-bezier(0.34, 1.56, 0.64, 1).
- Summary typewriter: starts at 900ms after load, types at 26ms per character, then fades in the citation chip at 220ms; loop resets after 4s hold.
- Highlight wipe: each highlighted phrase has a linear-gradient(Marker) background sized 0% 100% and grows to 100% 100% in 320ms ease-out when the typewriter passes its start index.
- Feature cards reveal on intersection: translateY 20px -> 0, 600ms ease-out, 90ms stagger. Hover lifts border to Ink/20 and card -2px over 180ms ease-out.

INTERACTION
Clicking a source pill toggles it on or off; the summary text changes and the citation count updates. Pause/Resume button under the demo card stops and restarts the typewriter. All buttons keyboard accessible with visible focus ring in Iris. prefers-reduced-motion: render the summary and all highlights fully typed, no pill motion.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Hero stacks copy then demo card full width. H1 42px. Source pills scroll horizontally within the card with hidden scrollbar, no page overflow. Feature grid single column. Workflow steps stack vertically with a 1px line on the left. Body 15px / 26px.`,
  }),
  definePrompt({
    id: "paper-tiger",
    name: "Paper Tiger Agency",
    category: "Agency",
    summary:
      "A loud agency landing page with oversized type and a project card that chases your cursor.",
    tags: ["agency", "cursor", "big type", "brutalist"],
    free: true,
    prompt: `Build a bold agency landing page called "Paper Tiger Agency" for a brand and digital studio. Output React + Tailwind or one HTML file with plain JS.

CONCEPT
Loud, fast and confident: bone paper, black ink, vermilion red and electric blue. Huge condensed type announces "WE MAKE BRANDS HARD TO IGNORE." Hovering a project row summons a floating preview card that follows the cursor with a slight lag and tilt. No stock photos: previews are CSS gradient compositions.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Paper Tiger®" left; Work, Services, Studio, Contact right; status dot "2 slots open" in vermilion.
2. Hero: eyebrow "Independent studio · Est. 2019", H1 three lines "WE MAKE / BRANDS / HARD TO IGNORE." at 13vw, sub-line right-aligned below, and a marquee strip "STRATEGY  /  IDENTITY  /  DIGITAL  /  MOTION" in 14px mono. Hovering big words swaps them to an outlined style.
3. Selected work list: five full-width rows (index, project name, category, year) separated by 1px black lines; each row has a hover state that turns the row background vermilion and text bone. A floating 280x200px preview card follows the cursor showing the hovered project's gradient art.
4. Services grid: three columns (Brand systems, Websites, Motion) with short lists and big numerals 01/02/03.
5. Studio strip: one paragraph, three stats (48 launches, 11 awards, 6 people) and a small team photo made of coloured blocks.
6. Footer CTA: massive "LET'S MAKE NOISE." and email button.

COLOURS (exact)
Bone #EDE9DF background; Black #0D0D0D text and footer; Vermilion #FF4D1F primary accent and hover rows; Electric Blue #2D5BFF preview card art; Lilac #C9B8FF preview card art; White #FFFFFF text on dark.

TYPOGRAPHY
Display: Anton, weight 400, Google Fonts, uppercase, letter-spacing -0.01em. Body and UI: Space Grotesk, weights 400, 500, 700, Google Fonts. Labels and marquee: JetBrains Mono 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: clamp(64px, 13vw, 190px) / 0.84; mobile clamp(48px, 17vw, 76px). Work row name: 44px / 1.0 desktop, 28px mobile. Section H2: 64px / 0.95; mobile 40px. Body: 17px / 28px. Labels: 13px / 18px, letter-spacing 0.08em. Buttons: 15px / 48px.

MOTION AND TIMING
- Load: H1 lines slide up from masks with 800ms cubic-bezier(0.16, 1, 0.3, 1), 100ms stagger; marquee starts at 18s linear infinite.
- Work rows: reveal 500ms ease-out, 60ms stagger. Hover fills the row with Vermilion using a pseudo-element scaleY 0 -> 1 from bottom in 260ms cubic-bezier(0.22, 1, 0.36, 1).
- Floating preview: position fixed, pointer-events none, opacity 0 -> 1 and scale 0.92 -> 1 in 220ms ease-out on row enter. Each frame, its center lerps toward the pointer by 0.12 and its rotation is (pointer velocity x) clamped to ±6deg. Hidden on touch.
- Big hero words: outlined text via -webkit-text-stroke 2px Black on hover, 120ms.
- Marquee pauses on hover.

INTERACTION
Each work row is a real link with a hover/focus preview; keyboard focus shows the same preview card anchored to the row. Contact button is mailto. prefers-reduced-motion: no lag or float; preview card appears statically on hover; marquee stays paused.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows wordmark and "Contact" pill only. H1 17vw with 0.86 line-height. Floating cursor preview is disabled; instead each work row shows a small 64px gradient thumbnail on the right. Marquee 24s. Services become a single column, footer H2 48px. No horizontal overflow.`,
  }),
  definePrompt({
    id: "noor-farouk",
    name: "Noor Farouk Portfolio",
    category: "Portfolio",
    summary:
      "A warm designer portfolio whose selected work slides sideways as you scroll down, then becomes swipeable on mobile.",
    tags: ["portfolio", "horizontal scroll", "editorial", "serif"],
    free: true,
    prompt: `Build a designer portfolio called "Noor Farouk Portfolio" for a brand and editorial designer. Output React + Tailwind or one HTML file with vanilla JS.

CONCEPT
A printed monograph that moves. Warm white paper, a charcoal serif voice, terracotta accents, and a pinned horizontal gallery where four projects glide left as the visitor scrolls down. The experience is led by typography and generous margins, never by effects for their own sake.

LAYOUT AND SECTION ORDER (top to bottom)
1. Fixed left rail on desktop (72px wide, full height): vertical "Noor Farouk" and "Brand & editorial designer, Cairo / Lisbon", plus a small "Available for Q2" dot at the bottom.
2. Intro block, left-aligned next to rail, min-height 92svh: eyebrow "Portfolio 2026", H1 "Design that reads like a sentence you remember.", 46ch intro, two links "Selected work ↓" and "Email".
3. Horizontal work section: a 320vh outer wrapper with a sticky 100svh inner viewport. Track holds four project panels, each 72vw (max 920px) wide with a 32px gap: a 16/10 gradient artwork, project title in serif 40px, category and year in mono 13px, and a short line. Scroll progress maps the track translateX from 0 to -(trackWidth - viewportWidth). Titles move slightly slower inside panels for parallax.
4. About band: two-column text with a small portrait made from a CSS gradient, and a list of services.
5. Recognition: four rows (Awwwards, Type Directors Club, PRINT, Brand New) as simple text lines.
6. Contact footer on charcoal: H2 "Have a story worth designing?", email link and social links.

COLOURS (exact)
Warm White #F6F3EE background; Charcoal #171717 text and footer; Terracotta #C96A4B accents and links; Olive #5C6650 project art; Mustard #D8A13A project art; Sand #E3D9CB project art; Paper #F6F3EE footer text.

TYPOGRAPHY
Display: Fraunces, weights 400 and 600, Google Fonts. Body and UI: Karla, weights 400 and 500, Google Fonts. Labels: IBM Plex Mono 400, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 84px / 0.98, letter-spacing -0.03em; tablet 60px; mobile 42px. Project title: 40px / 1.05; mobile 28px. Section H2: 52px / 1.05; mobile 32px. Body: 17px / 30px. Labels: 13px / 20px, letter-spacing 0.08em uppercase. Links: 15px / 44px.

MOTION AND TIMING
- Horizontal track: driven by scroll with requestAnimationFrame, translate3d(-progress * maxX, 0, 0); progress = clamp((scrollY - wrapperTop) / (wrapperHeight - viewportHeight), 0, 1). No smoothing on scroll to avoid lag.
- Panel art: inner artwork scale 1.08 -> 1 based on its distance from viewport center, and title translateX counter-moves by -40px * panel progress.
- Intro load: H1 fades up 24px over 700ms ease-out; rail slides in from x -16px, 600ms.
- Link underline draws in 220ms ease-out on hover; email link arrow nudges 4px.
- Scroll cue line loops scaleY 0 -> 1 -> 0 over 2.2s ease-in-out infinite.

INTERACTION
Wheel and keyboard scroll drive the pinned section. A thin progress indicator at the top shows 0-100% across the horizontal section. Clicking a project panel opens a mailto or case-study placeholder link. On prefers-reduced-motion, unpin the wrapper and show panels in a normal two-column grid.

MOBILE BEHAVIOUR (below 768px)
Hide the fixed side rail; header becomes a simple name row. Intro padding 20px and H1 42px. Disable the pinned scroll: the work track becomes a horizontal overflow-x auto strip with scroll-snap-type x mandatory and 20px padding; each panel is 84vw wide with 16px gap. About stacks into one column. Footer H2 34px. Ensure body has no horizontal overflow.`,
  }),
  definePrompt({
    id: "orbital-folio",
    name: "Orbital Folio",
    category: "Portfolio",
    summary:
      "A dark 3D card-stack portfolio where project cards orbit, tilt and respond to dragging.",
    tags: ["portfolio", "3d", "drag", "cards"],
    free: true,
    prompt: `Build a product designer portfolio hero called "Orbital Folio". Output React + Tailwind or one HTML file using CSS 3D transforms and a small pointer drag handler (no Three.js required).

CONCEPT
A zero-gravity archive. In deep space navy, five project cards float in a 3D ring around a soft glowing core. The ring turns slowly on its own and can be dragged with a flick; cards tilt toward the pointer, catch a comet-blue rim light, and display a gradient artwork with large case-study titles. It should feel tactile and premium.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Orbital / Folio", links Work, About, Notes, and a pill "Get in touch".
2. Hero stage, min-height 100svh, perspective 1400px: top-left eyebrow "Product designer · Systems & motion"; centre-right ring of 5 cards, each 260x340px with border-radius 20px; below-left H1 "Interfaces that pull you in.", 38ch intro, and a hint "Drag to orbit →". A soft radial blue-violet core glow sits at the centre of the ring.
3. Ring control dots: five small dots under the stage; active card index updates as the ring turns; clicking a dot animates the ring to that card.
4. Selected work list: five compact rows with title, year, and tags.
5. About strip and contact footer.

COLOURS (exact)
Space #0A0C12 background; Star #F5F3FF headings; Comet #7C9CFF rim light and links; Ember #FF8A5B gradient highlight; Nebula #2A1E4A cards and glow; Ice #141824 card surfaces; Muted #8E93A8 body text; Line #202536 borders.

TYPOGRAPHY
Display and body: Sora, weights 400, 600 and 700, Google Fonts. Labels and tags: IBM Plex Mono 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 88px / 0.98, letter-spacing -0.035em, weight 700; tablet 60px; mobile 40px. Card title: 26px / 1.1. Section H2: 44px / 1.05; mobile 30px. Body: 16px / 28px. Labels: 13px / 18px, letter-spacing 0.08em uppercase. Buttons: 15px / 46px.

MOTION AND TIMING
- Ring: five cards positioned with rotateY(index * 72deg) translateZ(420px) inside a preserve-3d container. Idle rotation is +4deg per second. Each card also counter-rotates its inner content so text stays readable facing the viewer.
- Drag: pointerdown records x; pointermove adds delta x * 0.35deg to rotation with no easing; on pointerup, velocity carries rotation with damping 0.94 per frame until below 0.05deg/frame, then idle rotation resumes after 1.2s.
- Card depth: cards farther from the viewer fade opacity from 1 to 0.45 and apply a 2px blur at the back. Hovered or front card scales 1.05 over 280ms cubic-bezier(0.22, 1, 0.36, 1) and shows a Comet border.
- Core glow: scale 1 -> 1.12 -> 1 and opacity 0.5 -> 0.75 -> 0.5 over 6s ease-in-out infinite.
- Intro: H1 lines rise from masks in 800ms cubic-bezier(0.16, 1, 0.3, 1).

INTERACTION
Drag anywhere on the stage to orbit; release to flick. Arrow Left/Right keys rotate by 72deg with a 480ms cubic-bezier(0.22, 1, 0.36, 1) transition; Home returns to the first card. Clicking a front card follows its case-study link. Pointer hovering a card adds a 4deg tilt toward the cursor via CSS variables. prefers-reduced-motion: no idle rotation or glow; cards sit in a static fan.

MOBILE BEHAVIOUR (below 768px)
Stage height 78svh, perspective 1100px, ring radius 300px, cards 190x250px. Drag works with touch-action: pan-y so vertical scrolling still works. H1 40px positioned above the ring instead of overlapping. Hide the hint text. Work list rows stack cleanly. No horizontal page overflow.`,
  }),
  definePrompt({
    id: "glass-orchard",
    name: "Glass Orchard",
    category: "3D / Interactive",
    summary:
      "A real-time 3D glass hero with transmission, bloom, float and pointer parallax, plus a clean fallback.",
    tags: ["3d", "three.js", "glass", "product"],
    free: true,
    prompt: `Build an interactive 3D hero called "Glass Orchard" for a premium glassware and botanical tonic brand. Output a React + Tailwind page using @react-three/fiber and @react-three/drei, or a single HTML file using Three.js from a CDN module.

CONCEPT
A single sculptural object floating in mist: an organic glass vessel (lathe geometry with a soft asymmetric waist) that refracts a warm orchard gradient. The page around it is quiet, so the material is the star. Users can drag to rotate and move the pointer to shift the light.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Glass Orchard", links Collection, Ingredients, Journal, and a pill "Shop the drop".
2. Hero, min-height 100svh, canvas absolute inset 0; overlay content on a 12-column grid: left top eyebrow "Botanical tonic No. 04", H1 "Light, poured slowly.", 40ch paragraph, two buttons "Shop the set" and "Watch the pour"; thin callout lines on the right pointing to the 3D object with labels "Hand-blown", "Botanical distillate", "72h infusion".
3. Specs strip: four columns (500ml, 0g sugar, 12 botanicals, Reusable glass).
4. Ingredients section: three cards on mist background with simple CSS/SVG botanical line art.
5. Closing CTA on deep leaf background: "Pour something slower." + shop button.

COLOURS (exact)
Mist #EEF3F1 background; Leaf #2F6B4F headings and CTA band; Amber #FFB86B warm light accent; Glass #DFF7F0 highlight tint; Ink #16332A body text; Shadow #0F2A22 deep text on light and button fill; Line #D5E0DC borders.

TYPOGRAPHY
Display: Cormorant Garamond, weights 400 and 600, Google Fonts. Body and UI: Manrope, weights 400, 500, 600, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 104px / 0.92, letter-spacing -0.03em; tablet 68px; mobile 46px. Section H2: 52px / 1.05; mobile 32px. Body: 17px / 30px. Callouts: 13px / 18px uppercase, letter-spacing 0.12em. Buttons: 15px / 48px.

MOTION AND TIMING
- Scene: renderer antialias true, cap DPR at 1.75. Environment: RoomEnvironment or drei Environment preset "studio" with intensity 1.15, no external HDR downloads. Material: MeshPhysicalMaterial, transmission 1, roughness 0.08, thickness 1.6, ior 1.45, clearcoat 1, color #DFF7F0, attenuationColor #2F6B4F, attenuationDistance 2.4.
- Float: object bobs y -0.08 to 0.08 over 6s ease-in-out (sine) and rotates slowly around Y at 0.15 rad/s; inner petal-like torus ring counter-rotates at -0.08 rad/s.
- Bloom: drei Bloom with luminanceThreshold 0.85, intensity 0.55, animated ±0.1 over 4s.
- Pointer parallax: pointer x/y lerped 0.06 into camera offset ±0.35 units and light position ±1.2 units; camera never yaws more than 8deg.
- Scroll: over the first 100vh the camera z moves from 5.2 to 4.2 and object y +0.1, eased with scroll progress.
- Load: canvas fades in over 600ms once first frame renders; overlay H1 lines rise 800ms cubic-bezier(0.16, 1, 0.3, 1), 90ms stagger.

INTERACTION
Drag to rotate the object around Y (clamp inertia, damping 0.05) and let it ease back to slow auto-rotation after 2s idle. Pointer move shifts light. Hovering the "Shop the set" button turns it from Shadow to Leaf over 200ms. Keyboard: canvas is aria-hidden, all actions exist as buttons/links.

MOBILE BEHAVIOUR (below 768px)
DPR cap 1.5, bloom intensity 0.35, no drag inertia (use one-finger drag without page scroll conflict via touch-action: pan-y on the canvas wrapper). Canvas object sits in the top 55svh, overlay copy stacks under it. H1 46px. Hide callout lines; show their labels as a wrapped row below the buttons. If WebGL is unavailable, render a static CSS glass orb fallback with radial gradients. prefers-reduced-motion: no float, no auto-rotation, static camera, reduced bloom.`,
  }),
  definePrompt({
    id: "kernel-playground",
    name: "Kernel Playground",
    category: "3D / Interactive",
    summary:
      "A WebGL-style dot-matrix hero that warps under the pointer and ripples on click.",
    tags: ["webgl", "shader", "interactive", "creative dev"],
    free: true,
    prompt: `Build an interactive creative-developer landing page called "Kernel Playground" for a browser-based prototyping collective. Output React + Tailwind plus a WebGL canvas, or one HTML file using Three.js from a CDN module. The hero must be a real-time shader, not a video or image.

CONCEPT
A living grid of lime dots on near-black, seen in slight perspective. Moving the pointer bends the grid like a trampoline. Clicking sends a ring ripple across the field that decays over a second. Huge condensed type sits on top like a terminal title screen. Playful, technical, unmistakably interactive.

LAYOUT AND SECTION ORDER (top to bottom)
1. Fixed nav, 64px, blend-mode difference: "KERNEL / PLAYGROUND" left; Experiments, Lab Notes, GitHub, and a pill "Open sandbox" right.
2. Hero, 100svh, canvas absolute inset 0. Overlay: top-left eyebrow "WebGL playground · 60fps"; bottom-left H1 "BREAK / THE GRID." at clamp 60-150px; bottom-right instruction "Move to bend. Click to ripple." in mono 13px; a small FPS/coordinates readout top-right that updates with the pointer, e.g. "x 0.42 / y 0.61".
3. Experiments strip: three cards (Fluid type, Particle text, Audio terrain) with CSS/SVG animated thumbnails.
4. Code panel: dark card with a 12-line GLSL snippet in syntax-highlighted spans (no library) and a "Copy shader" button.
5. CTA band: "Bring a weird idea." + "Start a project" button.

COLOURS (exact)
Void #05060A background; Bone #F2F0EA headings; Lime #C8FF3D grid dots, highlights and primary button; Magenta #FF3DAE ripple core; Cyan #3DE0FF secondary wave; Slate #12151D code card and experiment cards; Line #232836 borders; Muted #7E879C labels.

TYPOGRAPHY
Display: Archivo, weights 700 and 900, with font-stretch 125% if variable, Google Fonts. Body: Inter, weights 400 and 500. Labels and code: Space Mono 400 and 700, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: clamp(60px, 10vw, 150px) / 0.86, letter-spacing -0.02em, weight 900; mobile 56px. Section H2: 52px / 1.0; mobile 34px. Body: 16px / 28px. Mono readouts: 13px / 20px. Buttons: 15px / 46px.

MOTION AND TIMING
- Shader concept: fragment shader renders a grid of round dots in perspective on a plane (or fullscreen with uv perspective mapping). Grid spacing 0.055 in uv, dot radius 0.0075, soft edge via smoothstep, colour mix Lime -> Cyan near displaced areas, Magenta at ripple peak.
- Displacement: each dot is pushed away from the pointer position with falloff exp(-distance * 0.11) * 0.035; pointer position is lerped 0.08 per frame for a liquid feel. Idle wave: y += sin(time * 0.8 + grid.x * 2.0) * 0.004.
- Ripple: on pointerdown push an array of up to 4 ripples (origin, start time, strength 1). Each frame radius = (time - start) * 0.9 units; ring amplitude = strength * exp(-age * 2.8) * sin((dist - radius) * 38) * 0.02; remove after 1.2s.
- FPS readout updates every 500ms; dot count adapts so frame time stays under 16ms (reduce resolution on low-end).
- Overlay H1 words rise from masks, 800ms cubic-bezier(0.16, 1, 0.3, 1), 90ms stagger.

INTERACTION
Pointer move bends grid and updates readout. Click or tap spawns a ripple. Keyboard: pressing R triggers a random ripple at center; arrow keys nudge an invisible pointer; focus ring on buttons in Lime. "Copy shader" copies the GLSL and shows "Copied". prefers-reduced-motion: render one static frame of the grid and skip the animation loop; click effects are disabled.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Canvas stays full-bleed behind hero; DPR capped at 1.5 and grid resolution lowered (dot spacing 0.07). Touch: touchstart/touchmove update pointer and spawn ripples, with touch-action: pan-y so vertical scroll works. H1 56px at bottom-left, instruction text moves under it, readout hidden. Experiments cards stack one column. No horizontal overflow.`,
  }),
  definePrompt({
    id: "ritual-supply",
    name: "Ritual Supply",
    category: "E-commerce",
    summary:
      "A ceramic pour-over product page with sticky gallery, variant chips, accordions and a buy bar that slides in.",
    tags: ["ecommerce", "pdp", "sticky", "cart"],
    free: true,
    prompt: `Build a product detail page called "Ritual Supply" for a hand-thrown ceramic pour-over set. Output React + Tailwind or one HTML file with working client-side cart state.

CONCEPT
A slow-morning shop: clay and cream, soft rounded forms, serif product title, and one calm buying column. Product images are CSS/SVG compositions (no external photos): a dripper cone, a carafe and a cup arranged on layered colour fields. The page should make checkout feel like a ritual, not a rush.

LAYOUT AND SECTION ORDER (top to bottom)
1. Announcement bar, 36px: "Free carbon-neutral shipping over $75 · Ships in 2-3 days" on Charcoal.
2. Nav, 68px: "Ritual Supply" wordmark, links Shop, Brew guide, Our clay, Journal, cart icon with count badge.
3. Product section, two columns (58/42), max-width 1240px: left sticky gallery: large 4/5 frame with crossfading variants, four thumbnail buttons under it; right buy box: breadcrumb "Shop / Pour-over", H1 "The Morning Set", price $128, rating line "4.9 (214 reviews)", variant chips Glaze: Clay, Moss, Cream; quantity stepper; primary button "Add to cart — $128"; shipping note; three accordions "What's inside", "Care", "Shipping & returns".
4. "How it brews" three-up row with numbered steps and tiny SVG diagrams.
5. Reviews strip: three quote cards with initials and star rows.
6. Complete the ritual: two related product cards.
7. Footer with newsletter input.

COLOURS (exact)
Cream #FBF8F2 background; Clay #E7D8C9 gallery backdrop; Charcoal #22211F text and buttons; Terracotta #B4552D price, links and selected chips; Moss #5D6B4B variant art; Stone #7A746B secondary text; Line #E6DED3 borders.

TYPOGRAPHY
Display: DM Serif Display, weight 400, Google Fonts. Body and UI: DM Sans, weights 400, 500, 700, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 64px / 0.98, weight 400; tablet 46px; mobile 36px. Price: 28px / 1.0, weight 500. Section H2: 40px / 1.05; mobile 28px. Body: 16px / 27px. Buttons: 16px / 52px. Labels and chips: 13px / 20px, letter-spacing 0.04em.

MOTION AND TIMING
- Gallery variant swap: background crossfade 350ms ease-out; the frame's inner art scales 1.03 -> 1 over 500ms. Thumbnail selected ring fades in 180ms.
- Add to cart: button label swaps to "Added ✓" for 1.4s in 180ms; cart badge count bumps scale 1 -> 1.35 -> 1 over 360ms cubic-bezier(0.34, 1.56, 0.64, 1); a tiny toast "Added to cart" slides up 8px, 220ms ease-out, exits after 1.8s.
- Sticky buy bar (mobile and after scrolling past buy box on desktop): slides up translateY(100%) -> 0 in 380ms cubic-bezier(0.22, 1, 0.36, 1); contains product name, price and Add button.
- Accordions: grid-template-rows 0fr -> 1fr over 280ms cubic-bezier(0.22, 1, 0.36, 1), plus icon rotates 45deg.
- Reviews reveal 600ms ease-out with 80ms stagger.

INTERACTION
Variant chips select glaze and change gallery background/art and price stays $128. Quantity stepper min 1 max 9. Add to cart updates the badge and opens a mini cart drawer from the right (slide 360ms cubic-bezier(0.22, 1, 0.36, 1)) listing items, quantity, subtotal and a "Checkout" button that shows a demo message. Keyboard: chips use radio group semantics with arrow keys; accordions are buttons with aria-expanded. prefers-reduced-motion: no crossfade, bump or slide.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Nav shows wordmark and cart icon only. Gallery becomes a swipeable horizontal snap strip with 16px gaps; buy box follows. H1 36px. Variant chips wrap; add-to-cart full width 52px. Accordions single column. Sticky bottom buy bar 64px with price + "Add to cart", respecting env(safe-area-inset-bottom). Ensure no horizontal overflow.`,
  }),
  definePrompt({
    id: "clearwater-money",
    name: "Clearwater Money",
    category: "Fintech",
    summary:
      "A calm savings-app landing page with a balance card that counts up, draws a sparkline and previews monthly growth.",
    tags: ["fintech", "sparkline", "counter", "calculator"],
    free: true,
    prompt: `Build a landing page called "Clearwater Money" for a savings app that rounds up spending into a high-yield vault. Output React + Tailwind or one HTML file with small JS.

CONCEPT
Money feels clearer near water. A porcelain-white page with deep teal type, a mint accent, and one dark balance card that counts up while a mint sparkline draws itself. A small savings calculator makes the benefit concrete without hype. Honest, lucid, secure.

LAYOUT AND SECTION ORDER (top to bottom)
1. Nav, 72px: "Clearwater" wordmark with a droplet mark, links Vaults, Rates, Security, Help, and a pill "Open an account".
2. Hero, two columns 54/46, max-width 1200px, padding 88px top: left eyebrow "Round-ups, but useful", H1 "Small change, quietly working.", 42ch sub-line, email-style CTA pill "Get early access" + microcopy "4.6% APY · No monthly fee"; right the balance card: dark teal card with label "Vault balance", big animated amount $12,480.00, mint sparkline rising left to right, three mini stats (This month +$284, Round-ups 128, Goal 78%).
3. Trust row: "Built with regulated partners · FSCS eligible · Bank-grade encryption" with three simple text marks.
4. Three feature cards: "Rounds up every purchase", "Auto-sweeps payday surplus", "Pauses when funds are low". Each with a tiny SVG.
5. Savings calculator card: range slider "Monthly deposit" $50-$500 (default $150), toggle "Round-ups on/off", output "In 12 months you could have $X" with tabular numerals.
6. Security band on Deep Teal: three short lines with icons and a closing CTA.

COLOURS (exact)
Porcelain #F4F7F6 background; Deep Teal #0B3B3C card and dark band; Mint #B9F5D8 highlights, sparkline and CTA; Coral #FF6B57 primary buttons and slider thumb; Ink #10201F headings and body; Sea #E3F0EC feature card fills; Line #D5E2DE borders; Muted #5E7370 secondary text.

TYPOGRAPHY
Display and body: Instrument Sans, weights 400, 500, 600, 700, Google Fonts. Numerals, labels and rates: IBM Plex Mono 400 and 500, Google Fonts.

TYPE SIZES (desktop -> mobile)
H1: 76px / 1.0, letter-spacing -0.035em, weight 600; tablet 54px; mobile 38px. Section H2: 44px / 1.06; mobile 30px. Balance amount: 54px / 1.0 tabular-nums; mobile 42px. Body: 16px / 28px. Labels: 13px / 18px, letter-spacing 0.06em uppercase. Buttons: 15px / 48px.

MOTION AND TIMING
- Balance counter: counts 0 -> 12,480 over 1.3s ease-out when the card first enters view (IntersectionObserver threshold 0.4); suffix .00 stays fixed; tabular-nums prevents width jitter.
- Sparkline: SVG path stroke-dasharray/offset draws left to right over 1.4s cubic-bezier(0.22, 1, 0.36, 1); mint area fill fades in after; a small dot pulses at the end point every 2.4s.
- Card float: translateY -6px -> 0 over 7s ease-in-out infinite alternate; none on mobile.
- Mint highlight sweep behind the H1 word "quietly" draws in 500ms after load.
- Feature cards reveal 600ms ease-out, 90ms stagger.

INTERACTION
Calculator: range input updates the output instantly with the formula monthly * 12 * 1.046 (rounded, formatted with Intl.NumberFormat); round-ups toggle adds 15% and switches output colour. Both keyboard accessible. The early access form validates email and shows "You're on the list." for 2s. prefers-reduced-motion: amounts and sparkline appear final, card does not float.

MOBILE BEHAVIOUR (below 768px)
20px side padding. Hero stacks copy then balance card full width, amount 42px. Trust row wraps to two lines. Feature cards single column. Calculator card full width with slider 44px touch area, output 28px. Security band single column. No horizontal overflow; balance card uses overflow hidden.`,
  }),
];
