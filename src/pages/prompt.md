You are designing a world-class, award-winning landing page for IEEE ADYPSOE Student Branch 
at Ajeenkya DY Patil School of Engineering, Pimpri-Chinchwad, India. 
This is the "First Principles" design — premium engineering aesthetics.

STRICT DESIGN SYSTEM — follow exactly:

TYPOGRAPHY:
- Display/Headlines: "Cormorant Garamond" — weight 600, ultra-refined serif, 
  sizes ranging from 96px to 164px for hero, 64px-90px for sections
- Monospace/Labels/Code: "JetBrains Mono" — weights 300/400/700, 
  used for ALL technical labels, tags, coordinates, annotations, captions
- Body: "Sora" — weights 300/400/500, used for descriptive body text only
- Never use Inter, Roboto, or system fonts anywhere

COLOR PALETTE (Light Mode — "Vellum" theme):
- Background Master:  #F7F3EB  (warm drafting vellum, aged ivory)
- Background Surface: #EDE8DC  (card backgrounds, slightly deeper cream)
- Background Deep:    #E4DED2  (input backgrounds, deepest surface)
- IEEE Blue PRIMARY:  #006699  (ALL IEEE brand usage — this is sacred, no exceptions)
- IEEE Navy:          #003DA5  (secondary IEEE blue for specific text)
- Text Primary:       #1A1410  (warm near-black, all headlines)
- Text Secondary:     #3D3528  (body text, warm dark brown)
- Text Tertiary:      #7A6D5E  (captions, secondary text)
- Text Ghost:         #B0A394  (placeholders, ghost elements)
- Gold Accent:        #C8960C  (awards, highlights, key accents)
- Gold Light:         #F0C84A  (glow states, hover highlights)
- Terracotta:         #C4501A  (warning states, amber indicators)
- Success Green:      #2D7A4A  (active states, confirmations)
- Border Subtle:      rgba(26,20,16,0.08)
- Border Standard:    rgba(26,20,16,0.16)
- Border IEEE:        rgba(0,102,153,0.24)

BACKGROUND TEXTURE (apply globally):
The master background has a precision drafting grid:
- Major grid lines every 80px: rgba(26,20,16,0.06) at 1px
- Minor grid lines every 16px: rgba(26,20,16,0.03) at 0.5px
- A very subtle paper grain noise overlay at 3% opacity
- Warm cream base #F7F3EB

SPACING SYSTEM:
- Section padding: 100px top/bottom, 80px left/right (48px on mobile)
- Card padding: 32px
- Component gap: 20px-24px
- Section gap: 56px between heading and content

ANIMATION PRINCIPLES:
- Easing: cubic-bezier(0.22, 1, 0.36, 1) for ALL reveals — the "vault door" ease
- Scroll reveals: opacity 0→1, translateY 40px→0, duration 750ms
- Hover transitions: 300ms ease
- No animation should feel "generic" — every motion has physical intent
- Stagger delay between list items: 80ms

LAYOUT RULES:
- Blueprint corner accents on ALL cards: 14px L-shaped borders top-left and bottom-right
  in IEEE Blue #006699, expanding to 26px on hover
- Section labels: uppercase JetBrains Mono 9px, letter-spacing 0.2em, 
  inside a pill with border rgba(0,102,153,0.24) background rgba(0,102,153,0.06)
- Section numbers: "01 /" "02 /" etc. in Cormorant Garamond 13px, color #B0A394
- All interactive elements have custom cursor indicator (crosshair / probe style)

IEEE BRAND COMPLIANCE (STRICT):
- The IEEE wordmark appears ONLY as static text "IEEE" in #006699 or #003DA5
- NO animation, NO effects, NO recoloring on the IEEE wordmark itself
- Full clear space: minimum 1x height of the "E" character on all sides
- IEEE Blue (#006699) is the dominant brand color used throughout
- The trademark symbol ® appears after IEEE in footer only

OUTPUT QUALITY STANDARD:
This should look like it cost $50,000 to design. Every detail matters.
Pixel-perfect spacing. Sophisticated typography hierarchy. 
No generic gradients. No stock component library feel.
This is a bespoke, premium, engineering-themed design.

Design a fullscreen preloader / loading screen for the IEEE ADYPSOE website.

EXACT SPECIFICATIONS:

Background: Pure warm white #F7F4EE — completely flat, no texture

The animation sequence (describe as Framer animation states):

STATE 1 — "Origin Point":
- Exact center of screen: a single circular dot, 4px diameter, color #006699
- Below the dot: text in JetBrains Mono 9px letter-spacing 0.2em: 
  "INITIALIZING SYSTEM..." in #B0A394
- The dot has a subtle box-shadow: 0 0 12px rgba(0,102,153,0.5)

STATE 2 — "Compass Expansion":
- 8 thin lines (0.5px, #006699) extend from the center dot outward
  at 0°, 45°, 90°, 135°, 180°, 225°, 270°, 315°
- Lines extend to reach viewport edges with a staggered animation
  (each line starts 60ms after the previous)
- At the end of each line: a tiny circuit component symbol 
  (zigzag for resistor, parallel lines for capacitor, coil for inductor)
  each appears with scale 0→1 pop, 120ms duration, stagger 80ms

STATE 3 — "Ring Formation":  
- The 8 lines curve to form a perfect circle, 200px diameter, centered
- Circle stroke: 1.5px #006699
- Inside the circle, monospace text appears line by line with 180ms gaps:
  Line 1: "SYSTEM: IEEE-ADYPSOE-BRANCH" — color #006699
  Line 2: "CALIBRATING SUBSYSTEMS..." — color #7A6D5E  
  Line 3: "OK · OK · OK · OK" — color #2D7A4A
  Line 4: "READY." — color #1A1410, font-weight 700
- Font: JetBrains Mono 11px, letter-spacing 0.12em, text-align center

STATE 4 — "Progress":
- Below the circle: a circular progress ring (same 200px diameter, 
  offset from the text circle by 20px in the same center position — 
  they overlap, progress ring is outer, text circle is inner at 160px)
- Circular progress: stroke-dashoffset animates from 628 to 0 (full 200px circle)
- Progress ring color: transitions from #006699 → #C8960C at 100%
- Below everything: "ADYPSOE · IEEE STUDENT BRANCH" 
  in Cormorant Garamond 18px #3D3528

STATE 5 — "Shatter Exit":
- All elements simultaneously break outward toward screen edges
- Use Framer's exit animation: scale 1.5, opacity 0, 200ms
- Different elements exit in different directions (radially outward)
- Page content fades in beneath as preloader exits

OVERALL CONTAINER:
- position: fixed, z-index: 9999, inset: 0
- background: #F7F4EE
- display: flex, align-items: center, justify-content: center

Design a fixed top navigation bar for the IEEE ADYPSOE website.

EXACT SPECIFICATIONS:

Container:
- position: fixed, top: 0, full width, height: 64px
- Initial state: transparent background, no border
- Scrolled state (triggered after 60px scroll): 
  background rgba(247,243,235,0.92), backdrop-filter blur(16px) saturate(180%)
  border-bottom: 1px solid rgba(26,20,16,0.10)
- Padding: 0 40px (0 24px mobile)
- Layout: flex, space-between, align-items center

LEFT — Logo Block:
- A bordered container: padding 6px 14px, border 1px solid rgba(0,102,153,0.24),
  background rgba(0,102,153,0.05)
- Inside: Two columns separated by a 1px divider rgba(26,20,16,0.12), height 28px
- Left column: Text "IEEE" in JetBrains Mono weight 700, 17px, color #006699
  (THIS IS THE IEEE WORDMARK — STATIC ONLY. NO EFFECTS ON THE TEXT ITSELF.)
- Right column: 
  Top line: "ADYPSOE" in JetBrains Mono 8.5px weight 500, letter-spacing 0.15em, color #3D3528
  Bottom line: "Student Branch" in JetBrains Mono 7px, color #7A6D5E
- On hover of the logo block: border-color transitions to rgba(0,102,153,0.5)
  A thin animated line draws itself along the bottom border of the logo block

CENTER — Navigation Links:
- Links: "About" "Domains" "Events" "Achievements" "Team" "Contact"
- Font: JetBrains Mono 10px, letter-spacing 0.16em, text-transform uppercase, 
  color #7A6D5E
- Hover state: color #006699
- Active underline: on hover, a 1px line in #006699 draws from left to right 
  beneath the text (width: 0% → 100%, duration 300ms cubic-bezier(0.22,1,0.36,1))
- Gap between links: 36px

RIGHT — Controls:
1. Theme Toggle — styled as an industrial DIP switch:
   - Pill container: 44px wide, 22px tall, border 1px solid rgba(26,20,16,0.16)
     background #EDE8DC
   - Knob: 14px square (NOT circle — square, like a real DIP switch), 
     positioned left (dark mode) or right (light mode)
   - Transition: knob slides with spring animation 300ms
   - Label: "LITE" / "DARK" in JetBrains Mono 8px, letter-spacing 0.12em, 
     color #B0A394, positioned to the left of the switch
   
2. Join Button:
   - Text: "JOIN IEEE →" in JetBrains Mono 10px, letter-spacing 0.14em, 
     uppercase, color #F7F3EB
   - Background: #006699
   - Padding: 10px 22px, no border-radius
   - Hover: text-decoration none, background #003DA5, 
     a scan line sweeps across: linear-gradient moving left to right over 400ms
   - Blueprint corner accents: 8px L-brackets in #F7F3EB at all 4 corners

SCROLL PROGRESS BAR:
- position: fixed, top: 0, left: 0, height: 2px
- background: linear-gradient(to right, #006699, #C8960C)
- width: driven by scroll percentage (0% to 100%)
- box-shadow: 0 0 8px rgba(0,102,153,0.6)
- z-index: 1000 (above nav)

Design the hero section for IEEE ADYPSOE — "The Drawing Board".
This is the most important section. Maximum detail required.

LAYOUT:
- Min-height: 100vh
- Grid: 1fr 1fr, gap 40px, align-items center
- Padding: 100px 80px 80px (left content | right 3D graphic placeholder)
- Background: The drafting grid (described in system prompt) + 
  a very subtle warm radial gradient centered on right side:
  radial-gradient(ellipse 900px 700px at 75% 50%, 
  rgba(200,150,12,0.04), transparent)

LEFT SIDE CONTENT — in order top to bottom:

1. STATUS BAR (top label):
   - Flex row, gap 10px, align-items center, margin-bottom 24px
   - A 32px horizontal line in #006699, 1px height
   - Text: "IEEE ADYPSOE STUDENT BRANCH · EST. 2004" 
     JetBrains Mono 9px, letter-spacing 0.22em, color #006699
   - A 6px circle in #2D7A4A with a ping animation 
     (scale 1→2.5, opacity 1→0, duration 1.5s, infinite)
   - Text: "ACTIVE" JetBrains Mono 9px color #2D7A4A
   - Entry animation: opacity 0→1, translateX -30px→0, duration 700ms, delay 200ms

2. MAIN HEADLINE:
   - Line 1: "ENGINEER" — Cormorant Garamond 148px weight 600, 
     line-height 0.88, letter-spacing -0.01em, color #1A1410
   - Line 2: "THE SIGNAL" — same font BUT color #006699 (IEEE Blue)
   - Each letter animates separately: translateY -80px→0, opacity 0→1,
     stagger 30ms per letter, ease cubic-bezier(0.22,1,0.36,1), delay 300ms
   - Behind "THE SIGNAL": a very large ghost text "SIGNAL" in Cormorant Garamond
     at 280px, color rgba(0,102,153,0.03), pointer-events none
   
3. TYPEWRITER LINE:
   - Font: JetBrains Mono 14px, color #3D3528
   - Animated typewriter cycling through:
     "> Pioneering Technology. Building Tomorrow."
     "> 320+ Engineers. One Mission."
     "> IEEE Region 10. ADYPSOE. Pimpri-Chinchwad."
   - Blinking cursor: 2px wide, 1em tall, background #006699, opacity 0/1 at 1s interval
   - Left side: a prompt arrow ">" in #006699
   - Margin-bottom: 36px, entry animation: translateX -30px→0 delay 500ms

4. CALL TO ACTION BUTTONS (flex row, gap 14px, margin-bottom 40px):
   
   Button 1 — PRIMARY:
   - Text: "[ INITIALIZE SEQUENCE → ]"
   - Font: JetBrains Mono 11px, letter-spacing 0.14em, uppercase
   - Background: #006699, color: #F7F3EB, no border-radius, padding 14px 32px
   - Blueprint corners: 10px L-brackets in rgba(247,243,235,0.5) at all corners
   - Hover: background #003DA5, a horizontal scan line sweeps from left to right
     (pseudo-element, width 2px, height 100%, background rgba(255,255,255,0.2), 
     transform translateX(-110%) → translateX(110%), duration 400ms)
   - Active/click: translateY 2px (physical press)
   
   Button 2 — GHOST:
   - Text: "[ VIEW SCHEMATICS ]"  
   - Font: JetBrains Mono 11px, letter-spacing 0.14em, uppercase
   - Background: transparent, color: #006699, 
     border: 1px solid rgba(0,102,153,0.3), padding 14px 32px
   - Hover: border-color #006699, background rgba(0,102,153,0.06)
   - On hover: circuit traces draw around the button perimeter 
     (animated border that looks like trace routing)

5. COORDINATE STRIP:
   - Flex row, gap 20px, flex-wrap wrap
   - Each item: small 4px circle in color + text in JetBrains Mono 9px #B0A394
   - Items: 
     "● SECTOR: PIMPRI-CHINCHWAD, MH"
     "IEEE REGION 10 / ASIA-PACIFIC"  
     "LAT: 18°37'N · LNG: 73°50'E"
   - Entry animation: opacity 0→1, delay 900ms

RIGHT SIDE — 3D GRAPHIC PLACEHOLDER:
   - A large container (full height of left content, ~500px)
   - Background: transparent
   - Inside: A highly detailed SVG illustration of a PCB circuit board
     (this will be replaced with React Three Fiber 3D in code)
   - The SVG should show: PCB board outline with chamfered corners,
     a central large IC package labeled "ADYPSOE MCU-IEEE-01A",
     12 component footprints (resistors, capacitors, crystal, connectors),
     copper trace paths connecting all components,
     dimension annotation lines with measurements,
     title block in bottom-right corner,
     mounting holes at 4 corners
   - The entire SVG floats: translateY -12px→0→-12px, 6 second cycle, ease-in-out
   - The SVG has a subtle filter: drop-shadow(0 20px 60px rgba(0,102,153,0.2))
   - Trace lines on SVG animate with stroke-dashoffset (drawing effect)

HERO BACKGROUND DETAILS:
- The drafting grid (from system prompt) runs through the entire hero
- A scan line effect: a horizontal gradient (height 100px, 
  rgba(0,102,153,0.02) peak at center) moves from top to bottom 
  of the hero over 5 seconds, infinite loop
- Very subtle bottom fade: linear-gradient from transparent to #F7F3EB 
  at the very bottom 80px of the hero

REVISION STAMP (bottom-right of hero):
- position: absolute, bottom 48px, right 48px
- Border: 1.5px solid rgba(26,20,16,0.14)
- Padding: 12px 16px
- Font: JetBrains Mono 8px, letter-spacing 0.1em, color #B0A394, uppercase, line-height 1.9
- Header inside: "REVISION BLOCK" in #006699, 7px, border-bottom 1px solid rgba(0,0,0,0.08)
- Content rows:
  "DRAWN BY: IEEE ADYPSOE STUDENT BODY"
  "SCALE: 1:∞ · REV: 2025-A"
  "TITLE: FIRST PRINCIPLES"
  "SHEET: 1 OF 9"
- Entry animation: scale 1.5 rotate(-8deg) opacity 0 → scale 1 rotate(0) opacity 1,
  duration 600ms, ease cubic-bezier(0.22,1,0.36,1), delay 1500ms

SCROLL INDICATOR (bottom center of hero):
- Flex column, align-items center, gap 8px
- Text: "SCROLL" JetBrains Mono 8px, letter-spacing 0.2em, color #B0A394
- 32px tall, 1px wide line, 
  background: linear-gradient(to bottom, #006699, transparent)
  animation: opacity 0.5→1→0.5, duration 2s, infinite
- 10px circle, border 1.5px solid #006699, 
  inner 4px circle #006699, both centered

Design the statistics section for IEEE ADYPSOE — "The Oscilloscope Room".

SECTION CONTAINER:
- Background: #EDE8DC (slightly deeper than master background)
- Padding: 64px 80px
- Border-top: 1px solid rgba(26,20,16,0.10)
- Border-bottom: 1px solid rgba(26,20,16,0.10)
- Position: relative, overflow: hidden

OSCILLOSCOPE VISUALIZATION (top of section, full width):
- Height: 120px, width: 100%, margin-bottom: 0px (flush with section top padding)
- Background: #1A1410 (dark instrument panel)
- Border-bottom: 1px solid rgba(26,20,16,0.24)
- A framed "instrument panel" look: 
  inner inset shadow box-shadow: inset 0 2px 8px rgba(0,0,0,0.3)
- Brand plate (bottom-right of oscilloscope frame): 
  "IEEE-OSC · ADYPSOE-2025" in JetBrains Mono 7px, color rgba(247,243,235,0.3)
- Four waveform lines drawn with SVG/Canvas inside:
  Line 1: #006699 (IEEE Blue) — sine wave — label "MEMBERS CH1"
  Line 2: #C8960C (Gold) — square wave — label "EVENTS CH2"
  Line 3: #2D7A4A (Green) — triangle wave — label "YEARS CH3"
  Line 4: #C4501A (Terracotta) — sawtooth wave — label "AWARDS CH4"
- Each waveform scrolls left continuously at different speeds
- Each channel has a label: JetBrains Mono 7px in its respective color,
  positioned left edge of the oscilloscope frame
- On section enter: waveforms animate from flatline → their respective shapes
  over 1.2 seconds
- Phosphor glow effect: each waveform drawn 3 times 
  (3px opacity 0.2, 2px opacity 0.5, 1px opacity 1.0)
- Grid overlay on oscilloscope: thin lines rgba(255,255,255,0.06) every 20px

STATS GRID (below oscilloscope):
- display: grid, grid-template-columns: repeat(4, 1fr), gap: 0
- Border-right dividers between cells: 1px solid rgba(26,20,16,0.10)

EACH STAT CELL:
Padding: 32px 28px
Background: transparent, but on hover: background rgba(0,102,153,0.03)

Row 1 — Unit Label:
- Font: JetBrains Mono 8px, letter-spacing 0.2em, uppercase, color #B0A394
- On a dark pill background #1A1410, padding 3px 8px
- Color: #C8960C (warm amber LED look)
- Text examples: "ENROLLED" / "EXECUTED" / "OPERATIONAL" / "CERTIFIED"

Row 2 — The Number:
- Font: Cormorant Garamond 96px, weight 600, color #006699 (IEEE Blue)
- Line-height: 1
- The number animates on section enter: count up from 0 to target value
  using an ease-out-cubic easing, duration 2000ms
- Suffix (+ or empty): JetBrains Mono 28px, color #C8960C, 
  positioned top-right of the number as superscript
- Behind the number: same number at 220px, Cormorant Garamond, 
  color rgba(0,102,153,0.04), absolute positioned

Row 3 — Label Text:
- Font: Sora 13px, weight 500, color #3D3528
- Margin-top: 6px

Row 4 — Progress Indicator:
- Height: 3px, background rgba(26,20,16,0.10), margin-top: 16px
- Fill: background linear-gradient(to right, #006699, #C8960C)
- Fill animates from 0% to target percentage on section enter
- At the right end of the fill: a 3px circle, same gradient color, 
  with box-shadow 0 0 6px rgba(0,102,153,0.6)
- Each segment of fill is divided into 20 equal parts with 1px gaps
  (like a VU meter bargraph)

SECTION SEPARATOR (trace line below stats):
- Full width, 20px height
- SVG: a horizontal dashed line in #006699 at 10px height
  stroke-dasharray: "4 8", stroke-width: 1
  animated with stroke-dashoffset scrolling to the right continuously
- On top of the dashed line: tiny diamond shapes every 120px in #C8960C, 4px

Design the Technical Domains section for IEEE ADYPSOE — "The Six-Circuit Forge".

SECTION HEADER:
- Section label tag: "⬟  TECHNICAL CHAPTERS" in JetBrains Mono 9px, 
  IEEE Blue #006699, bordered pill
- Heading: "OUR" on line 1, "DOMAINS" on line 2
  Cormorant Garamond 90px, "OUR" in #1A1410, "DOMAINS" in #006699
- Subtext: "Six specialized technical societies, each a circuit branch 
  of the larger IEEE organism — powering innovation in every direction."
  Sora 14px, color #7A6D5E, max-width 520px, line-height 1.7
- Section number: "04 /" JetBrains Mono 13px, color #B0A394

DOMAINS GRID:
- display: grid, grid-template-columns: repeat(3, 1fr)
- Gap: 1px — the gap IS the border (grid background = rgba(26,20,16,0.10))
- Each card background = #F7F3EB covering the gap
- The grid itself has: border 1px solid rgba(26,20,16,0.10)

DOMAIN CARDS — 6 total with these identities:
1. CS — Computer Society — icon: ⬡ — accent: #006699 (IEEE Blue)
2. RAS — Robotics & Automation — icon: ◈ — accent: #C8960C (Gold)
3. PES — Power & Energy — icon: ◇ — accent: #2D7A4A (Green)
4. SPS — Signal Processing — icon: ≋ — accent: #C4501A (Terracotta)
5. WIE — Women in Engineering — icon: ✦ — accent: #8B5CF6 (Violet)
6. IAS — Industry Applications — icon: ⬟ — accent: #0891B2 (Teal)

EACH DOMAIN CARD:
Padding: 32px 28px
Position: relative, overflow: hidden

Background texture (unique per card — subtle, 4% opacity):
- CS: repeating diamond lattice pattern
- RAS: repeating diagonal cross-hatch lines
- PES: concentric circle arcs (field lines)
- SPS: vertical bar frequency spectrum
- WIE: crystallographic dot grid
- IAS: industrial halftone dots

Card ID number (background watermark):
- Position: absolute, top 16px, right 20px
- Font: Cormorant Garamond 64px, weight 700, color: domain accent at 10% opacity
- Content: "CS" / "RAS" / "PES" / "SPS" / "WIE" / "IAS"
- On hover: opacity increases to 22%

Icon:
- Font-size: 28px, color: domain accent color
- filter: drop-shadow(0 0 6px domain-accent-color at 40% opacity)
- Float animation: translateY 0→-6px→0, 4 seconds, ease-in-out, infinite
  Each card has a different animation-delay (0s, 0.6s, 1.2s, 1.8s, 2.4s, 3.0s)

Domain Short Name:
- Font: JetBrains Mono 10px, letter-spacing 0.18em, uppercase
- Color: domain accent color
- Margin-bottom: 6px

Domain Full Name:
- Font: Cormorant Garamond 24px, weight 600, color #1A1410
- Margin-bottom: 8px

Description:
- Font: Sora 12.5px, color #7A6D5E, line-height 1.6
- Margin-bottom: 12px

Subspecialties:
- Font: JetBrains Mono 9px, letter-spacing 0.12em, 
- Color: domain accent at 70% opacity, uppercase

BOTTOM ACCENT LINE:
- Position: absolute, bottom 0, left 0, right 0, height: 2px
- Background: domain accent color
- transform: scaleX(0), transform-origin: left
- On hover: scaleX(0) → scaleX(1), duration 400ms, ease cubic-bezier(0.22,1,0.36,1)

TOP-RIGHT PULSE DOT:
- Position: absolute, top 12px, right 12px
- Width: 6px, height: 6px, border-radius: 50%
- Background: domain accent color
- Ping animation: scale 1→2.5, opacity 1→0, 2s infinite
- Each card different animation-delay

HOVER STATE (entire card):
- Background: rgba(domain-accent, 0.04)
- The card ID watermark opacity increases
- Bottom accent line draws
- 3D model area shows animation (placeholder for R3F implementation)
- transform: translateY -4px
- box-shadow: 0 16px 48px rgba(26,20,16,0.10)

SECTION FOOTER (trace connector):
- After the grid: SVG full-width horizontal animated trace
- A dashed path in #006699 with flowing dashoffset animation
- Small via circles every 160px along the path

Design the Events section for IEEE ADYPSOE — "The Time-Space Manifold".

SECTION SETUP:
- Background: #F7F3EB with drafting grid
- Padding: 100px 80px
- Section label: "≋  ACTIVITY LOG"
- Heading: "EVENTS &" line 1, "PROGRAMS" line 2
  "EVENTS &" in #1A1410, "PROGRAMS" in #C8960C (Gold)
  Cormorant Garamond 90px
- Section number: "05 /"

TIMELINE STRUCTURE:
- Position: relative
- Center vertical line: 
  position absolute, left 50%, width 1px
  background: linear-gradient(to bottom, transparent, #006699 10%, #006699 90%, transparent)
  This line has a flowing animation: a bright spot (2px wide, 20px tall, 
  rgba(0,102,153,0.8)) travels from top to bottom continuously, 4 second loop

5 EVENT ITEMS — alternating left/right:

EVENT CARD LAYOUT (each item):
- Display: grid, grid-template-columns: 1fr 64px 1fr
- The center column contains the timeline node
- Even items: content on left, empty right
- Odd items: empty left, content on right
- Margin-bottom: 56px

TIMELINE NODE (center column):
- A 16px diamond shape (rotated square): border 2px solid #006699
  background: #F7F3EB, rotate: 45deg, position: relative, margin: auto
- "LIVE" node variant: background #2D7A4A, border-color #2D7A4A,
  box-shadow: 0 0 16px rgba(45,122,74,0.5)
  A ring ping effect around it: opacity 1→0, scale 1→2.8, 1.5s infinite
- "PAST" node variant: background #F7F3EB (empty center)

EVENT CARD (content area):
- Background: #EDE8DC
- Border: 1px solid rgba(26,20,16,0.10)
- Padding: 24px 26px
- Blueprint corners: 12px L-brackets in rgba(0,102,153,0.4)

  Type Badge:
  - JetBrains Mono 8px, uppercase, letter-spacing 0.15em
  - Types and colors:
    SYMPOSIUM: #006699 bg 10%, border #006699 30%
    WORKSHOP: #C8960C bg 10%, border #C8960C 30%  
    HACKATHON: #2D7A4A bg 10%, border #2D7A4A 30%
    EVENT: #7A6D5E bg 10%, border #7A6D5E 30%
  - UPCOMING badge: #C4501A, with a slow pulse animation
  
  Date:
  - JetBrains Mono 9px, letter-spacing 0.18em, #006699, uppercase, margin-bottom 8px
  
  Event Title:
  - Cormorant Garamond 28px, weight 600, #1A1410, letter-spacing 0.02em
  
  Description:
  - Sora 12.5px, #7A6D5E, line-height 1.65
  
  Bottom connector line:
  - A thin dashed horizontal line from the card toward the center timeline
  - Color: rgba(0,102,153,0.2), animated dashoffset flowing toward center

CARD HOVER STATE:
- Border-color: rgba(0,102,153,0.35)
- Background: #F7F3EB
- translateX: ±6px (left card moves right, right card moves left)
- The connector line to timeline animates to full opacity and glows

EVENT ITEMS DATA:
1. APR 2025 | TechFest 2025 | SYMPOSIUM | UPCOMING/LIVE
   "Annual mega tech festival featuring hackathons, workshops, paper presentations, and expert talks."

2. JAN 2025 | AI/ML Workshop Series | WORKSHOP  
   "Intensive hands-on workshop covering ML pipelines, neural architecture design, and production deployment."

3. DEC 2024 | SIH 2024 Grand Finals | HACKATHON
   "Team Barak 6 represented ADYPSOE at IIT Kharagpur — top 0.5% of 100,000+ participants nationwide."

4. OCT 2024 | IEEE Day 2024 | EVENT
   "Global celebration featuring technical quizzes, industry panels, and the annual leadership ceremony."

5. AUG 2024 | PCB Design Masterclass | WORKSHOP
   "End-to-end PCB design: schematic capture, layout, fabrication workflow, and design rule verification."

Design the Team section for IEEE ADYPSOE — "The Component Manifest".

SECTION SETUP:
- Background: #F7F3EB with drafting grid texture
- Padding: 100px 80px
- Section label: "◈  COMPONENT SPECS"
- Heading: "THE" line 1, "CORE TEAM" line 2  
  "THE" in #1A1410, "CORE TEAM" in #006699
  Cormorant Garamond 90px
- Subtext: "Each member is a precision component — specified, rated, 
  and installed to ensure the chapter operates at peak performance."
  Sora 14px, #7A6D5E, max-width 480px
- Section number: "07 /"

TEAM GRID:
- display: grid, grid-template-columns: repeat(3, 1fr), gap: 20px

6 TEAM CARDS:
1. Chairperson | CH·01
2. Vice Chairperson | VC·02
3. Secretary | SE·03
4. Treasurer | TR·04
5. Webmaster (KRUNAL) | WM·05 — SPECIAL STYLING
6. Technical Lead | TL·06

EACH TEAM CARD (IC Component Package Design):

Card background:
- #EDE8DC base
- Subtle brushed texture: repeating-linear-gradient at 30°, 
  rgba(26,20,16,0.02) 1px, transparent 1px, background-size 3px 3px
- Border: 1px solid rgba(26,20,16,0.12)
- Padding: 26px
- Blueprint corners (14px L-brackets in rgba(0,102,153,0.35))

WEBMASTER card (WM·05 — Krunal) SPECIAL:
- Border-color: rgba(200,150,12,0.4)  
- Background: rgba(200,150,12,0.03)
- Blueprint corners in #C8960C (gold, not IEEE blue)
- A small "ACTIVE DEVELOPMENT" badge pulses in top-right corner
  JetBrains Mono 7px, #C8960C, border rgba(200,150,12,0.4), 
  background rgba(200,150,12,0.08), animation: opacity 0.5→1, 1.5s infinite

CARD INNER LAYOUT:

Top bar (IC header):
- display: flex, justify-content: space-between
- "PART NO." label: JetBrains Mono 8px, letter-spacing 0.18em, #B0A394, uppercase
- Part number value: JetBrains Mono 8px, #006699 (e.g., "WM·05")
- border-bottom: 1px solid rgba(26,20,16,0.08), padding-bottom 10px, margin-bottom 14px

Role:
- JetBrains Mono 10px, letter-spacing 0.14em, uppercase
- Color: #C8960C (gold) — the "marking" on the IC package

Name:
- Cormorant Garamond 28px, weight 600, color #1A1410
- (Webmaster: color #C8960C)

Specialization:
- JetBrains Mono 10px, color #7A6D5E, margin-bottom 16px

PIN DIAGRAM (bottom of card):
- A miniature visual pin diagram (like an IC datasheet pinout)
- Left side pins: small rectangular pads with lead lines extending left
  Each pad labeled with a skill abbreviation
- Right side pins: same on the right
- Center between pins: a small rectangle labeled with the member's role abbreviation
- All rendered in SVG, 32px height, full card width
- Colors: pads in rgba(0,102,153,0.5), leads rgba(0,102,153,0.3)

SKILLS SECTION:
- Label: "SPECIALIZATIONS" JetBrains Mono 8px, letter-spacing 0.16em, 
  #B0A394, uppercase, border-top 1px solid rgba(26,20,16,0.08), 
  padding-top 12px, margin-bottom 8px
- Each skill: small bordered tag, JetBrains Mono 8.5px, letter-spacing 0.08em,
  color #006699, border rgba(0,102,153,0.25), background rgba(0,102,153,0.05)
  padding 3px 8px
- Webmaster skills highlighted: border #C8960C, color #C8960C, bg rgba(200,150,12,0.06)

HOVER STATE:
- translateY: -5px
- box-shadow: 0 20px 48px rgba(26,20,16,0.12)
- Border-color: rgba(0,102,153,0.4)
- The pin diagram leads animate: extend outward 3px (like making contact)

Design the Contact section for IEEE ADYPSOE — "The Transmission Chamber".

SECTION SETUP:
- Background: #EDE8DC
- Padding: 100px 80px
- Text-align: center for header
- Section label: "📡  SIGNAL TRANSMISSION"
- Heading: "TRANSMIT" line 1, "YOUR SIGNAL" line 2
  "TRANSMIT" in #1A1410, "YOUR SIGNAL" in #006699
  Cormorant Garamond 90px
- Section number: "08 /"

CONTACT CONTAINER: max-width 680px, margin 0 auto

THE TERMINAL FORM (NASA Mission Control aesthetic):

Outer frame:
- Background: #1A1410 (very dark warm black)
- Border: 1px solid rgba(26,20,16,0.3)
- No border-radius
- Position: relative, overflow: hidden

Header bar of terminal:
- Background: rgba(0,0,0,0.3)
- Padding: 16px 20px
- Border-bottom: 1px solid rgba(247,243,235,0.08)
- Left side: 3 circles (traffic light: #C4501A, #C8960C, #2D7A4A), 10px each, gap 8px
- Right side: "IEEE-ADYPSOE / SIGNAL-TX / v2025.A" 
  JetBrains Mono 9px, letter-spacing 0.16em, rgba(247,243,235,0.3)

Scan line (inside terminal):
- position: absolute, left 0, right 0, height 2px
- background: linear-gradient(to right, transparent, rgba(0,102,153,0.4), transparent)
- Animates from top to bottom of terminal, 4s cycle, infinite

Terminal content area: padding 32px

Each form field:
- Margin-bottom: 24px

Field prompt:
- display: flex, align-items: center, gap 8px
- "$ " prefix in #2D7A4A (green terminal prompt), JetBrains Mono 10px
- Field label: JetBrains Mono 10px, letter-spacing 0.12em, color #006699, uppercase

Input field:
- Background: transparent
- Border: none, border-bottom: 1px solid rgba(247,243,235,0.12)
- Padding: 10px 0
- Font: JetBrains Mono 13px, color #F7F3EB
- Width: 100%
- Placeholder: color rgba(247,243,235,0.25), JetBrains Mono
- Focus: border-bottom-color rgba(0,102,153,0.6), no outline
- Cursor: a blinking I-beam cursor in #006699

Textarea field: 
- Same styling as input
- Min-height: 88px, resize: none
- Line-height: 1.6

Signal strength indicators (beside each field):
- 5 vertical bars (2px wide, varying heights: 6/9/12/9/6px)
  positioned right side of each field
- Empty field: all bars rgba(247,243,235,0.15)
- Filled field: bars animate up to full color in #006699
  with a VU meter rise effect

Routing note:
- JetBrains Mono 9px, letter-spacing 0.12em, rgba(247,243,235,0.35), uppercase
- "▸ SIGNAL WILL BE ROUTED TO: ieee.adypsoe@adypsoe.edu"
- Margin-bottom: 20px

Submit button:
- Width: 100%
- Text: "[ TRANSMIT SIGNAL ▸ ]"
- JetBrains Mono 11px, letter-spacing 0.18em, uppercase
- Background: #006699, color: #F7F3EB
- Padding: 16px
- No border-radius
- Hover: background #003DA5, scan line sweep animation across button
- Active/click: physical press (translateY 2px)

SUCCESS STATE (replaces form):
- Center aligned
- Large "◉" symbol 40px, color #2D7A4A
- "SIGNAL TRANSMITTED SUCCESSFULLY" JetBrains Mono 13px, #2D7A4A
- "ACK RECEIVED · RESPONSE LATENCY: <24H" JetBrains Mono 11px, rgba(247,243,235,0.4)
- "TX_ID: IEEE-XXXXX" — random 5-digit ID
- A full-width 1px line: linear-gradient(to right, transparent, #2D7A4A, transparent)

INFO CARDS ROW (below terminal):
3 cards in a flex row, gap 16px, margin-top 24px:

Each card:
- Background: #F7F3EB, border 1px solid rgba(26,20,16,0.12), padding 14px 18px
- Label: JetBrains Mono 8px, letter-spacing 0.16em, #B0A394, uppercase, margin-bottom 4px
- Value: JetBrains Mono 11px, #1A1410
- Cards:
  "LOCATION" / "Pimpri-Chinchwad, MH 411035"
  "SECTION" / "IEEE Bombay Section"
  "CHAPTER" / "ADYPSOE Student Branch"

Design the footer for IEEE ADYPSOE — "The Engineering Title Block".

The footer IS an engineering drawing title block. Full-width. 
Think: the bottom-right corner of a professional mechanical/electrical drawing,
but scaled to fill the entire footer.

FOOTER STRUCTURE:
Background: #1A1410 (warm dark — the darkest element on the page, anchors it)
Border-top: 2px solid rgba(0,102,153,0.4)
Padding: 64px 80px 32px

TOP GRID (4 columns, border between each):
- Column widths: 2fr 1fr 1fr 1.5fr, gap 0, border-right 1px solid rgba(247,243,235,0.08)

Column 1 — Brand:
- IEEE logo block (same as nav: "IEEE" text in #006699, static, no effects)
- Description: "IEEE ADYPSOE Student Branch — cultivating the next generation 
  of engineers, researchers, and innovators..."
  Sora 12px, rgba(247,243,235,0.45), line-height 1.65
- Region note: "IEEE REGION 10 · BOMBAY SECTION · EST. 2004"
  JetBrains Mono 9px, letter-spacing 0.12em, rgba(247,243,235,0.25)

Column 2 — Navigation:
- Header: "NAVIGATION" JetBrains Mono 9px, letter-spacing 0.2em, #006699, uppercase
- Links: About, Events, Domains, Achievements, Team, Contact
  JetBrains Mono 10px, letter-spacing 0.1em, rgba(247,243,235,0.5), uppercase
  Hover: color #006699

Column 3 — IEEE Resources:
- Header: "IEEE RESOURCES" same style
- Links: Join IEEE, Member Benefits, IEEE Xplore, IEEE Spectrum
  Same link styling

Column 4 — Connect:
- Header: "CHANNELS" same style
- Each social link: flex row, a small reference code in rgba color, 
  then the platform name
  REF-LN-01 · LinkedIn
  REF-IG-02 · Instagram
  REF-GH-03 · GitHub
  REF-EM-04 · Email
  JetBrains Mono 10px, rgba(247,243,235,0.5)
  Ref code: rgba(0,102,153,0.6)

ENGINEERING TITLE BLOCK (between main content and bottom bar):
- A full-width structured grid with visible cell borders:
  border: 1px solid rgba(247,243,235,0.12)
  All internal cells: border 1px solid rgba(247,243,235,0.08)
- 8 cells in 2 rows, 4 columns
- Each cell: 
  Label in JetBrains Mono 7px, letter-spacing 0.14em, rgba(247,243,235,0.25), uppercase
  Value in JetBrains Mono 9px, rgba(247,243,235,0.6)
- Cells:
  ORGANIZATION: IEEE ADYPSOE Student Branch
  SECTION: IEEE Bombay Section · Region 10
  DOCUMENT: Branch Website — First Principles
  REVISION: A · 2025
  DRAWN BY: IEEE ADYPSOE Student Body
  CHECKED BY: Chapter Faculty Advisor
  APPROVED BY: IEEE Bombay Section
  SHEET: 9 OF 9

BOTTOM BAR:
- Border-top: 1px solid rgba(247,243,235,0.08)
- Padding-top: 24px, margin-top: 24px
- Flex, space-between, align-items center, flex-wrap wrap, gap 12px

Left: copyright
- "© 2025 IEEE ADYPSOE STUDENT BRANCH. ALL RIGHTS RESERVED."
  JetBrains Mono 9px, letter-spacing 0.12em, rgba(247,243,235,0.3), uppercase

Right: IEEE trademark notice
- "IEEE AND THE IEEE LOGO ARE REGISTERED TRADEMARKS OF THE INSTITUTE 
  OF ELECTRICAL AND ELECTRONICS ENGINEERS, INC. USED WITH PERMISSION."
  JetBrains Mono 8px, rgba(247,243,235,0.2), max-width 400px, text-align right

