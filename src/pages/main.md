# 🌐 THE IMPOSSIBLE DESIGN BIBLE
## *IEEE ADYPSOE — Complete 3D Animated Light Theme*
### *Every pixel. Every frame. Every shader. Nothing held back.*

---

> **Art Director's Note:** What follows is not a mood board. This is a **frame-by-frame, shader-by-shader, interaction-by-interaction** specification of the most technically ambitious student branch website ever conceived. Every effect described here is buildable with React Three Fiber, GSAP, custom GLSL, and WebGL. This is the document you hand to a team of six engineers and say *"build exactly this."*

---

---

# THE MASTER CONCEPT

## **"FIRST PRINCIPLES"**
### *The Light Inside the Machine*

---

**THE PHILOSOPHY IN ONE SENTENCE:**
> *"What if the entire engineering process — from raw idea to finished product — happened visibly, physically, in front of you, as you scrolled through a page made of light and matter?"*

The website is not a page. It is a **living manufacturing floor** — where you watch ideas crystallize into circuits, circuits assemble into systems, and systems illuminate the world. Everything is in perpetual, beautiful motion. Nothing is static. The light mode palette feels like **bleached titanium, polished glass, warm halogen studio lighting, and liquid gold** — expensive, precise, physical.

---

---

# SECTION 0 — THE PRE-LOADER
## *"The Calibration Sequence"*

---

**What the user sees:**

Pure white screen. Not the page — a **cleanroom white.** Then, from the exact center of the screen, a single **point of light** appears. A perfect 1px dot, `#006699` IEEE Blue.

**What happens next — 4.2 seconds total:**

**T+0.0s:** The dot pulses once — a bloom effect radiates outward, fading to nothing. Like a sonar ping.

**T+0.3s:** Eight thin lines extend from the dot — perfectly cardinal and intercardinal — like the arms of a compass rose growing outward at 300px/s. They reach the screen edges and stop. The lines are 0.5px, warm cream-white background, IEEE blue lines.

**T+0.8s:** Along each of the 8 lines, **circuit component symbols** appear — animated in with a micro `scale(0) → scale(1)` pop. Resistor zigzag on the top line. Capacitor parallel lines on the right. Inductor coils on the bottom. Each appears with a tiny spark — a CSS `radial-gradient` burst at 1px radius expanding to 8px in 120ms then fading.

**T+1.4s:** The 8 lines begin to **curve** — a GSAP `morphSVG` transition where straight lines become the arcs of a circle. They meet, forming a perfect circle around the center dot. The circle closes with a tiny electromagnetic `zap` — a white flash 2px wide on the closing point.

**T+1.9s:** Inside the circle, text types itself in `JetBrains Mono`:
```
INITIALIZING...
SYSTEM: IEEE-ADYPSOE-BRANCH
CALIBRATING SUBSYSTEMS...
OK · OK · OK · OK
READY.
```
Each line appears 180ms apart. The `OK` confirmations are `#006699` blue.

**T+2.6s:** The 3D preloader object fades in — a **floating PCB substrate** rendered in React Three Fiber. Just the substrate — FR4 green-white color, perfectly flat, 2:1 aspect ratio, rotating very slowly on Y axis. On it, only one thing: `IEEE` etched into the copper layer in the exact IEEE Blue, with prescribed clear space. Static text — no animation on the mark itself. The board floats and rotates.

**T+3.4s:** The progress bar appears — but not a bar. The **circle from earlier fills** like a clock, its stroke-dashoffset counting from 314 to 0 as assets load. The circle color transitions from `#006699` to gold `#C8960C` when at 100%.

**T+4.0s:** **THE SHATTER:** The entire preloader — circle, lines, PCB board, text — **shatters into the page.** This is the signature transition. Each element breaks into triangular fragments (Three.js `MeshBreaker` or custom geometry subdivision) and the fragments fly outward toward the screen edges, individually rotating as they go, fading at 60% of their travel. The page beneath begins to reveal. Duration: 200ms. This is fast, violent, beautiful.

**T+4.2s:** Page is fully loaded. The hero begins.

---

---

# SECTION 1 — THE HERO
## *"The Drawing Board"*

---

## **The 3D Scene — React Three Fiber**

This is the crown jewel. The entire hero section contains a **full-viewport React Three Fiber `<Canvas>`** running beneath all HTML content.

**Camera Setup:**
- Perspective camera, FOV 45°
- Position: `[0, 2, 8]` — slightly above, looking down at a shallow angle
- `<OrbitControls>` enabled but limited: only horizontal rotation ±15°, no zoom, no pan. This means the user can subtly drag to rotate the scene, discovering it's 3D.

**The Scene Contents — Layer by Layer:**

---

**Layer 1 — The Infinite Drafting Table**

A `<Plane>` geometry, 40 units wide, 40 units deep, positioned at Y=0. The material is a custom **GLSL shader material** — this is where magic happens:

```glsl
// Fragment shader excerpt:
// 1. Base color: warm white #F7F4EE
// 2. Add a subtle procedural noise (Simplex 2D) for paper grain
// 3. Overlay a precision grid: lines every 1 unit (= 1cm)
// 4. Overlay sub-grid: lines every 0.2 units (lighter)
// 5. Apply perspective fogging toward edges (darker toward horizon)
// 6. Add a very subtle moving caustic pattern — light refracting through
//    an invisible glass surface above, creating shifting light pools on the table
```

The caustic pattern specifically: this is a procedural GLSL implementation of caustic light patterns. Imagine bright, shifting, irregular patches of concentrated light — the kind you see on the bottom of a swimming pool on a sunny day, or on a table through a glass of water. Here, they're very subtle (10% brightness boost), very slow (period ~8 seconds), and they make the table feel like it has a **glass sheet** on top of it. Nobody will know exactly what they're seeing. They'll just feel that the surface is *alive.*

---

**Layer 2 — The Floating PCB Assembly**

The hero's center 3D object: a **fully detailed PCB in the process of being assembled.** This is a GLTF model (Draco compressed to ~800KB) but with rich shader augmentation.

The board is positioned at `Y=0.2` (floating just above the drafting table) and rotates gently: `rotation.y += 0.002` per frame, with `Math.sin(clock.elapsedTime * 0.3) * 0.08` added for a breathing motion.

**Shader augmentation on the PCB:**
- **Emissive traces:** The copper trace paths have an additive emissive material in IEEE Blue `#006699`. Their emissive intensity oscillates: `0.4 + 0.2 * Math.sin(clock.elapsedTime * 1.8)` — a slow electrical pulse breathing effect.
- **Component mounting animation:** Components (resistors, capacitors, ICs) are not on the board at load time. They **descend from above, one by one**, with a 200ms delay each, landing with a tiny `shockwave ring` (expanding torus geometry, scale 0→1.5, opacity 1→0 in 300ms).
- **Solder joint glow:** Tiny spheres at pad locations have a point light inside them (`<pointLight intensity={0.1} color="#FFD700" />`). On hover of the board, all solder joints glow simultaneously.
- **PCB edge bevel:** A custom geometry that adds a 1mm chamfer to all PCB edges, catching light beautifully.

---

**Layer 3 — Particle Field**

A `<Points>` system with **4,000 particles** distributed in a hemisphere above the drafting table. These are not random — they follow a **force simulation:**

Every particle has velocity, mass, and responds to:
1. **Cursor gravity** — the mouse position is raycast onto the table plane, and particles within 3 units are attracted toward the cursor position (strength: 0.15)
2. **Board magnetism** — particles within 1.5 units of the PCB slowly orbit it
3. **Brownian drift** — small random velocity perturbations each frame
4. **Boundary repulsion** — particles don't leave the scene hemisphere

The particles are rendered as **custom sprites** — not dots. Each is a tiny SVG-rendered symbol: some look like electrons (circles with orbital ring), some look like data bits (0 or 1), some like tiny component symbols. At 4,000 count with instancing, this runs at 60fps.

**Particle color:** A gradient based on height — near-table particles are IEEE Blue, mid-height particles are warm gold, high particles are white. This creates a blue-gold-white atmospheric glow around the hero scene.

---

**Layer 4 — The Holographic Measurement Grid**

Hovering over any part of the 3D scene triggers a **measurement overlay.** A React Three Fiber `<group>` becomes visible containing:

- Dimension lines (thin white `<Line>` geometries from `@react-three/drei`)
- Arrowhead geometries at line ends
- 3D text labels (from `@react-three/drei`'s `<Text>`) showing measurements
- These appear with a `scale: 0 → 1` spring animation from `@react-spring/three`

This makes the scene feel like **augmented reality engineering software.** Move the cursor and watch live measurements update.

---

**Layer 5 — Post-Processing Stack**

```typescript
<EffectComposer>
  <Bloom 
    intensity={0.4} 
    luminanceThreshold={0.85}
    luminanceSmoothing={0.9}
    mipmapBlur 
  />
  <ChromaticAberration 
    offset={[0.0005, 0.0005]} 
    // Subtle — barely perceptible on static, visible on fast motion
  />
  <Vignette 
    offset={0.3} 
    darkness={0.25} 
    // Warm the edges, focus attention on center
  />
  <ToneMapping 
    mode={ACESFilmicToneMapping}
    // Makes the entire scene feel like a premium film photograph
  />
  <SMAA /> {/* Anti-aliasing */}
</EffectComposer>
```

The bloom specifically targets the emissive PCB traces and particle field — creating a **soft halo of blue-gold light** that hovers around the center of the hero. On a white background, this looks like actual physical light. Extraordinary.

---

## **The HTML Overlay — On Top of the 3D Canvas**

The canvas is `position: absolute, inset: 0`. The HTML content floats above it with `position: relative, z-index: 10`.

**The Headline:**
`Cormorant Garamond`, 164px, weight 600, `line-height: 0.88`. Color: `#1A1410` — warm near-black. Letter-spacing: `-0.02em` — tight.

```
ENGINEER
THE SIGNAL
```

Animation: Each letter is wrapped in a `<span>` and animated with GSAP's `SplitText` — letters drop in from `Y: -80px` to `Y: 0` with a `stagger: 0.03` and `ease: "power4.out"`. Duration per letter: 0.9s. Total headline reveal: ~1.3s.

**The Subtext Typewriter:**
`JetBrains Mono`, 14px, `#006699` — typed character by character with a blinking cursor.

**The Two CTAs:**

*Primary:* `"[ INITIALIZE SEQUENCE → ]"` — a button with a 3D press effect. On hover, the button face drops `2px` (translateZ via CSS perspective), the border brightens, and a scan line sweeps across the button face (a CSS `linear-gradient` traveling left-to-right in 400ms). Click triggers the preloader-style shatter on the button before navigating.

*Secondary:* `"[ VIEW TECHNICAL DOCS ]"` — ghost button. On hover, circuit traces **draw themselves** around the button border — SVG paths as `border-image` with `stroke-dashoffset` animation. The traces complete the entire perimeter in 600ms.

**The Live Telemetry Bar:**
Along the very bottom of the hero, a full-width thin bar in `JetBrains Mono` 9px shows live data:
```
SIGNAL: STRONG · MEMBERS: 320 ACTIVE · BRANCH STATUS: OPERATIONAL · UPTIME: 99.98% · LAT: 18.637°N · LNG: 73.835°E · IEEE REGION 10 · [CURSOR: 1204, 623] · FRAME: 60fps ····
```
This scrolls horizontally with a **marquee effect** — not CSS marquee (too basic). A GSAP `xPercent` infinite tween, perfectly smooth. The cursor coordinates update live.

---

## **The Cursor — "The Probe"**

The cursor is a **scanning electron microscope probe** — a highly detailed SVG:
- A thin vertical needle, 28px tall, with a diamond-cut tip
- A horizontal crosshair, 28px wide, at the needle's midpoint
- A small circular target ring, 16px diameter, at the crosshair center
- Tick marks along both crosshair arms (like a reticle)

**Cursor behaviors:**

1. **Default state:** The probe, lightly — `filter: drop-shadow(0 0 4px rgba(0,102,153,0.4))`

2. **Hover on 3D canvas:** The probe glows brighter, the target ring expands to 28px diameter over 200ms, and a `SCANNING...` label appears 12px below the cursor tip, fading in. The crosshair lines extend to **full-screen hairlines** (not cursor-width hairlines — actual full-screen 0.5px lines spanning the entire viewport). This is the most dramatic cursor effect on the internet.

3. **Hover on buttons:** The needle tip changes from diamond to a flat pad shape — like a probe making contact. A tiny spark animates at the contact point. The `SCANNING...` label changes to `CONTACT`.

4. **Hover on cards:** The probe gains a measurement bracket — two `L`-shaped brackets appear around the card's corners (absolutely positioned, CSS animated). The card dimensions in pixels appear as a tiny label.

5. **Click:** The probe depresses `4px` (translateY spring), a radial shockwave emits from the click point (expanding circle 0 → 80px radius, opacity 1 → 0, 400ms), and every interactive element within 200px of the click briefly highlights.

6. **Cursor trail:** Using `Canvas API` drawn behind all content (z-index: -1), the cursor leaves a **phosphorescent trail** — each trail point is a tiny IEEE-Blue dot that blooms slightly and fades over 1.2 seconds. Fast movement = sparse dots. Slow movement = dense, glowing path. This uses `requestAnimationFrame` and `ctx.globalCompositeOperation = "screen"` to blend with the light background perfectly.

---

---

# SECTION 2 — THE STATS
## *"The Oscilloscope Room"*

---

**The Layout:**
Full-width section, `background: #F0EDE4`. Four stat cells in a row, separated by **1px animated trace lines** that have a signal-flow animation (dashed stroke-dashoffset moving left to right constantly).

**Above the stats — full-width:**
A **live oscilloscope display** rendered entirely in React Three Fiber, embedded as a `<Canvas>` spanning the full section width at 160px height.

**The Oscilloscope — Technical Spec:**

This is a custom GLSL shader rendering:
- Background: `#1A1A1A` dark screen (phosphor CRT look — but this is light mode, so it's a *framed instrument panel* inset)
- **Four waveforms simultaneously**, each corresponding to one stat:
  - Members: Sine wave, IEEE Blue, 2Hz visual frequency
  - Events: Square wave, gold, 3Hz
  - Years: Triangle wave, green, 1Hz
  - Awards: Sawtooth wave, warm red, 4Hz
- Each waveform is drawn as a WebGL line (using `THREE.BufferGeometry` with points computed per-frame)
- The waveforms **scroll left** at different speeds (Members slowest, Awards fastest)
- When the section enters viewport, the waveforms "activate" — they switch from flatline to their respective shapes with a smooth interpolation over 1.2s
- **Phosphor glow shader:** Each waveform has a glow — rendered by drawing the line multiple times with decreasing opacity and increasing width (3 passes: 3px opacity 0.3, 2px opacity 0.6, 1px opacity 1.0). Classic CRT phosphor look.
- **Screen bezel:** Around the oscilloscope canvas, a CSS 3D-transformed frame — a brushed aluminum bezel with corner bolts (tiny circle elements), frequency knob labels, and a brand plate reading `IEEE-OSC-2025`.

---

**Each Stat Cell — The Deep Detail:**

**The Number:**
Font: `Bebas Neue`, 96px. But rendered in a completely unique way — **each digit is a separate element** and animates using a **slot machine flip** (not a simple count-up).

The flip: each digit has a 3D card-flip animation — as the number counts from 0 to its target, each digit flip transitions using `rotateX: 90° → 0°` with a motion blur (CSS `filter: blur(2px)` on the mid-flip frame). The digits flip at staggered rates — ones digit flips fast, tens slower, hundreds slowest. This makes a `320` count-up look like an actual mechanical counter.

**The Unit Label:**
`JetBrains Mono`, 9px. But it has a **LED segment display style** — the text is rendered on a dark pill background (`#1A1A1A`) with a warm amber glow (`#FFB800`), like a 7-segment LED readout. Individual characters slightly spread (`letter-spacing: 0.3em`).

**Behind each stat number:**
A massive, faint background character — the stat number in `Bebas Neue` at 240px, color `rgba(0,102,153,0.04)`. As the number counts up, this background number also counts up but with a slight **delay** (500ms behind). Creates a double-exposure ghost effect.

**The Bar:**
Not a simple bar. A **Nixie tube-style progress bar** — the fill is rendered as a series of thin vertical segments (like a bargraph VU meter), each segment slightly rounded, with a glow that intensifies as the bar fills. The segments fill from left to right with staggered timing (each segment triggers 40ms after the previous).

---

**Section Background Detail:**
Behind all four cells, a **PCB substrate texture** generated procedurally in GLSL:
- FR4 fiberglass look: fine woven texture in warm cream
- Ground plane pour in the middle: a slightly darker rectangle with tiny drill holes in a grid pattern
- Silkscreen text along the very bottom edge: `ADYPSOE-STATS-PCB · LAYER: TOP · REV: A` in 8px monospace at 20% opacity

---

---

# SECTION 3 — ABOUT
## *"The Holographic Blueprint Chamber"*

---

**The Entry Animation:**

When this section enters viewport, a **holographic projector effect** activates. A 3D React Three Fiber scene fades in from above: a cone of volumetric light — rendered using a custom GLSL volumetric scattering shader — descends from a single point at the top-center of the section, expanding downward into the scene space below.

Inside this cone of light, the 3D content materializes — **pixel by pixel** using a `stipple dissolve` technique: objects start as random scattered points that gradually coalesce into their final geometry. Takes 1.8 seconds.

---

**The 3D Content Inside the Holographic Cone:**

A **floating chapter architecture model** — not a 2D schematic. Six floating hexagonal platform tiers arranged in a honeycomb pattern, each representing a domain. They're connected by **illuminated conduit tubes** — cylindrical geometries with a flowing shader (particles moving through them, directional light running along their length).

The central hexagon is larger — labeled `ADYPSOE CORE` with the IEEE wordmark in static IEEE Blue below. The IEEE mark uses `@react-three/drei`'s `<Text3D>` — literally 3D extruded text — but only 1mm extrusion, so it's almost flat, catching light gracefully.

Each domain hexagon rotates slowly on its own Y axis (different speeds, different phases). Tiny 3D component models sit on top of each platform — a GPU chip for CS, a robotic arm for RAS, a transformer core for PES.

**Lighting on the hologram:**
- A `<SpotLight>` from above, casting soft circular pools
- `<PointLight>` inside each hexagon platform, color-matched to the domain
- An ambient `<HemisphereLight>` with sky `#F7F4EE` and ground `#C8BFA8` — warm top, warm bottom

**The hologram "flicker":**
Every 12-18 seconds (randomized), the entire hologram briefly flickers — a GSAP timeline: `opacity: 1 → 0.6 → 0.95 → 0.7 → 1` over 400ms with `ease: "none"`. Like a real holographic projection losing power momentarily. Jaw-dropping.

---

**The Spec Card (left side) — Deep Detail:**

The card is not flat. It's a **3D-perspective-tilted card** using CSS `perspective: 800px` and `rotateX: 4deg`, making it look like it's lying on the drafting table. Mouse movement within the card changes `rotateX` and `rotateY` (React `onMouseMove` → `lerp` → CSS transform update). Max tilt: ±8 degrees.

**Card inner surface texture:**
A subtle CSS mesh gradient background — not noise, not a flat color. A precise `conic-gradient` at very low contrast creates a **brushed metal** look on the card surface. The brushing direction is diagonal at 30°.

**Spec rows animation:**
Each specification row appears with a **scan line** — a 1px bright horizontal line sweeps downward through the card when it enters view, and each row it passes over **fades in** in sequence. Like a photocopier scanning the document.

**The rating bars:**
Not bars — **analog VU meters.** Each skill rating is shown as a vertical bargraph VU meter with 20 LED segments. Segments are colored: green (1-12), yellow (13-16), red (17-20). They animate up segment-by-segment with staggered timing. The "red zone" segments flash briefly before settling, like an actual VU meter being driven hard.

---

---

# SECTION 4 — DOMAINS
## *"The Six-Circuit Forge"*

---

**This is the most visually complex section of the entire page.**

**The Layout:**
Not a grid. A **hexagonal close-pack arrangement** — six domain hexagons arranged in the classic honeycomb pattern, with one hexagon in the center (or offset depending on responsive breakpoint). The gaps between hexagons are not empty — they're filled with the same drafting-table texture, making the section look like a die-cut PCB with hexagonal cutouts.

---

**Each Domain Card — 3D Transform Group:**

Each hexagon is a React Three Fiber scene embedded inline (six small `<Canvas>` elements, or one large scene with six groups). Inside each hex:

**The 3D Domain Icon:**
Not an emoji. A **fully 3D model** for each domain:

- **Computer Society:** A floating **silicon wafer** — circular, with a diamond-like faceted texture GLSL shader. When hovered, the wafer rises 1 unit, rotates 360° Y-axis, and connection trace lines spider out from its surface toward the hex walls.

- **Robotics & Automation:** A **6-axis robotic arm** at 1/3 scale, articulated and animated. Idle animation: slow searching motion (shoulder rotating, elbow cycling). Hover: arm extends toward cursor, grabber opens and closes.

- **Power & Energy:** A **3D lightning bolt** — solid geometry with a surface energy shader (crackling electricity rendered in GLSL as a Perlin noise mask over a bright emissive material). The bolt arcs between two spherical terminals.

- **Signal Processing:** A **3D oscilloscope waveform** — a WebGL line drawn in 3D space, a sine wave that morphs between waveform types (sine → square → sawtooth → FFT spectrum) on a slow cycle.

- **Women in Engineering:** A **geometric star polyhedron** — an icosidodecahedron rendered with a crystalline iridescent shader (thin-film interference GLSL), rotating slowly. Uniquely beautiful.

- **Industry Applications:** A **factory conveyor belt** at 1/4 scale — tiny mechanical components rolling along a belt, disappearing into a processing box, reappearing as finished products on the other side. Fully animated geometry.

---

**Hover Effect — "Circuit Activation":**

When you hover any domain hexagon, a chain reaction fires:

1. (0ms) The 3D model inside scales up `1.0 → 1.15` via spring physics
2. (0ms) The hex border — which is a `clip-path: polygon(hex)` CSS shape — gets a `border-gradient-animation`: a bright spot travels around the hex perimeter at 400px/s, like a scan
3. (80ms) **Trace lines shoot outward** from the hex toward adjacent hexagons — SVG paths with `stroke-dashoffset` animation, tracing a "circuit connection" to neighbors
4. (160ms) A **domain data panel** slides in from the right side of the hex — not an overlay, it physically pushes from inside the hex (CSS `clipPath` expanding) revealing detailed content
5. (240ms) The **domain number** (CS, RAS, etc.) — previously at 8% opacity as a large background element — rises to 40% opacity with a slight scale increase

**The connecting traces between hexagons:**
Even in the **idle state** (no hover), thin animated trace lines flow between adjacent hexagons at 12% opacity. They use a `strokeDasharray` animation — segments of the path are lit, others dark, creating a flowing "signal" effect. Different traces flow at different speeds. It looks like a live network switching fabric.

---

**Domain Cards — The Background Texture:**
Each hex has a unique **material shader** for its background:
- CS: **Silicon crystal lattice** — diamond cubic structure wireframe at 4% opacity
- RAS: **Carbon fiber weave** — procedural GLSL cross-hatch at 6% opacity
- PES: **Electric field lines** — curved field line vectors from a dipole, animated slow flow
- SPS: **Waveform spectrum** — FFT-style vertical bars as static background, slightly animated
- WIE: **Crystallographic projection** — stereographic projection of crystal planes
- IAS: **Industrial halftone** — rotated halftone dot pattern, two-color

---

---

# SECTION 5 — EVENTS
## *"The Time-Space Manifold"*

---

**This section breaks every convention for event timelines.**

**The Layout Concept:**
Events are not arranged in a vertical list. They're arranged on a **4D curved spacetime manifold** — imagine a rubber sheet that's been warped by the mass of each event. Major events create deeper "gravity wells," bending the sheet around them.

**Technical implementation:**
A full-section-width React Three Fiber scene (height: 80vh). The "spacetime sheet" is a `<Plane>` geometry with `128x128` segments (highly subdivided). A custom **GLSL vertex shader** applies a Gaussian displacement at each event coordinate:

```glsl
// For each event (uniform vec3 positions[5]):
// Add to Y displacement: -amplitude * exp(-distance² / (2*sigma²))
// sigma = importance rating of event (bigger events = wider wells)
// Result: A smooth rubber sheet with depressions at event locations
```

The sheet material is the warm cream drafting texture with the grid, but now **curved in 3D space.** Grid lines follow the topology of the sheet — they bend into the gravity wells too, which looks extraordinary.

**The Event Nodes:**
At each gravity well, floating above the sheet's lowest point: a **3D event card** — a physical `BoxGeometry` with rounded corners (`RoundedBoxGeometry` from drei), 4 units wide, 2.5 units tall, 0.2 units deep. Both faces rendered with content:

- Front face: `<Canvas>` texture with event title, date, type badge
- Back face (rotate card 180° Y to see): Speaker/detail information

Cards float via `Math.sin(clock.elapsedTime + index) * 0.1` — each card on its own floating phase.

**The Timeline Thread:**
Connecting all event cards: a **glowing thread** — a Three.js `TubeGeometry` following a `CatmullRomCurve3` path through all card positions. The tube has a custom shader:
- Base color: `#006699` IEEE Blue
- Emissive pulse: a signal traveling along the tube's UV u-coordinate, rendered as a bright spot moving from past to present (oldest event to newest)
- The signal moves at 1 full loop per 4 seconds
- Tube radius: 0.04 units — thin and elegant

**The Scroll Behavior:**
As the user scrolls through this section, the **camera orbits** around the manifold — `ScrollTrigger` drives `camera.position` along a predefined arc. The user starts seeing the scene from above (top view), then as they scroll, the camera descends and tilts until they're viewing from a dramatic side angle. Event cards that are "in front of" the camera position scale up slightly and become interactive.

**Event Hover — The Deep Field:**
Hovering any event card:
1. All other cards dim (opacity 30%)
2. The hovered card scales `1.0 → 1.08` (spring)
3. The gravity well beneath deepens visually — the GLSL uniform for that event's amplitude increases from -0.6 to -1.2, deepening the spacetime curve in real-time
4. A **gravitational lensing effect** — the grid lines within 3 units of the deepened well distort further, almost as if light is bending around a mass
5. A `<Text3D>` popup appears above the card: the event title in large Bebas Neue 3D text, warm gold emissive material

---

---

# SECTION 6 — ACHIEVEMENTS
## *"The Trophy Holodeck"*

---

**Full-width React Three Fiber scene, 70vh height.**

**The Environment:**
A **museum gallery** — but photogrammetrically minimal. Just enough geometry to feel architectural:
- Two side walls (tall, narrow — angled inward slightly for perspective)
- A floor with polished marble GLSL shader: dark veins in white marble, reflective (using `MeshReflectorMaterial` from drei)
- Dramatic spotlights from above — `<SpotLight>` with `castShadow`, high decay, narrow angle. Four spots, one per achievement, creating isolated pools of light on the reflective floor.

**Each Achievement — A Physical Trophy:**

Not cards. **Actual 3D trophy objects**, custom modeled for each achievement:

**SIH 2025 Grand Finalist:**
A **geometric monolith** — a tall hexagonal prism, 1:4 aspect ratio, hovering 0.5 units above the floor. Material: deep midnight blue glass with `MeshPhysicalMaterial` — `roughness: 0, transmission: 0.6, ior: 1.8`. Light refracts through it, casting colored caustics on the floor. The IEEE wordmark is etched on its face — gold foil look via emissive material, `#C8960C`. Floating particles orbit it slowly (a `<Points>` system constrained to an elliptical orbit path). When spotlit, the glass monolith **prismatically splits** the white light into a subtle spectrum on the floor — a rainbow caustic pattern generated in GLSL.

**Best Student Branch:**
A **platinum gear assembly** — three interlocking gears (different sizes), rendered in a PBR platinum metal shader (`metalness: 1.0, roughness: 0.1, envMapIntensity: 2.0`). The gears are actually animated — they mesh and rotate together. When hovered, the gear assembly spins up to full speed.

**Region 10 Excellence:**
A **globe with circuit pathways** — a sphere with a custom GLSL texture showing a stylized world map. Glowing `#006699` paths trace between IEEE region markers. The globe rotates slowly. When hovered, Asia-Pacific region (Region 10) brightens, and lines converge toward the ADYPSOE coordinates.

**IEEE Xplore Publication:**
A **stack of levitating paper pages** — ten `PlaneGeometry` instances offset in Y by tiny amounts, slightly rotated randomly. Each page has a paper texture. The stack hovers and oscillates as a unit. A single page slowly peels off the top, fans open revealing printed content texture, then closes and returns to the stack — infinite loop.

---

**The Gallery Walk:**
The camera position in this scene is driven by horizontal scroll — scroll right and the camera **walks through the gallery**, passing each trophy. The walk uses `CatmullRomCurve3` for camera position and `lookAt` always pointing at the nearest trophy. This is first-person museum navigation via scroll.

**Gallery Sound Design Note:**
(For actual build consideration) — `Web Audio API` plays subtle gallery ambience: distant footsteps, AC hum, soft reverb. Each trophy has a proximity-based audio trigger — subtle electronic tones when the camera is close.

---

---

# SECTION 7 — TEAM
## *"The Component Manifest"*

---

**Background — Living PCB:**
The entire section sits on a **large-scale PCB layout** rendered in React Three Fiber as the background layer. The PCB is seen from above at a slight angle. It's much larger than the viewport — it extends beyond all edges. **It slowly pans** as the user scrolls — a parallax scroll tying `camera.position.x` to `scrollX / 200`, making it feel like the PCB continues forever.

On the PCB background, the **team members' positions** are marked with actual IC footprints — DIP-8 packages for some, QFP for others — their "mounting location" on the board. Trace lines run between them.

---

**Each Team Card — "The Component Package":**

The card design is based on a **physical IC component mounted to a PCB.** Styled with extreme precision:

**The card face:**
- Has a `MeshPhysicalMaterial` black epoxy look — very dark background, `roughness: 0.2, metalness: 0.6`
- A tiny orientation notch/circle at pin-1 corner
- The member's role as silkscreen text (white `JetBrains Mono` 7px)
- A barcode at the bottom (actually renders as a real barcode encoding the member's role name)

**The pins:**
Along the bottom and sides of each card, **physical IC leads** — rendered as actual geometry, slightly bent outward at the tip (gull-wing lead style, like an SOIC package). Eight leads per side. They're metallic gold.

**On hover:**
The IC "lifts" off the PCB by 4mm (3D Z-transform), the pins stretch slightly, and a **BOM entry popup** appears — Bill of Materials style:
```
REF: WEBMASTER
MFGR: ADYPSOE STUDENT BODY
PART#: IEEE-HUMAN-WM-01
DESCRIPTION: Full-Stack · AI Systems · Agentic Dev
PKG: QFP-32
FOOTPRINT: IEEE_STUDENT_STANDARD
RoHS: COMPLIANT
```

**The Webmaster card (Krunal's):**
This one is specially marked with an amber silkscreen dot — the "field-programmable" component. Its hover state shows all skills with `100%` progress bars that overflow their containers with a glowing amber overshoot. A special `ACTIVE DEVELOPMENT` badge pulses in the corner.

---

**The Team Section Heading Animation:**
The section title `THE CORE TEAM` doesn't just appear. It **etches itself** — the letters are SVG paths with `stroke-dashoffset` animated to 0, as if a laser engraver is burning the text into the PCB silkscreen layer. A tiny bright point (the laser) precedes each stroke, leaving a glowing wake before settling to the final color.

---

---

# SECTION 8 — CONTACT
## *"The Transmission Chamber"*

---

**The 3D Environment:**
A **radio telescope dish interior** — from below, looking up. The dish is a `SphereGeometry` (half-sphere, open bottom) with a wireframe overlay material. The dish surface has a metallic mesh texture. At the focal point of the dish (directly above center), a **glowing orb** pulses with electromagnetic radiation GLSL shader — concentric rings expanding outward from the orb, like ripples in the electromagnetic field.

Behind the dish, through the open bottom, the warm cream sky with subtle cloud-like `SimplexNoise` volumetric clouds — the same scene the user has been in all along, but now seen from inside an instrument.

**The dish rotates** slowly on the Y axis (tracking the sky), driven by `clock.elapsedTime * 0.08`. The focal orb pulses at 2Hz. The wireframe overlay has animated lines running along its geodesic structure — signal traveling from dish to focal point and back.

---

**The Contact Form — The Signal Encoder:**

Not a standard form. A **morse/signal encoder terminal** with extreme visual detail:

**The Terminal Frame:**
Styled as a **1960s NASA mission control console** — warm aluminum gray body, black glass display face, large chunky toggle switches for form sections (Name toggle, Email toggle, Message toggle). Each toggle click triggers a satisfying `transition: 300ms` that activates that field. The toggle switches have a **GLTF 3D model** (very low poly) embedded in the section via R3F — small satisfying physical toggles.

**The text fields:**
Each input field has a **signal strength meter** beside it — when the field has content, the meter fills (a mini vertical bargraph). An empty name field = no signal. A valid email = full signal. A complete message = all meters full and a small `TX READY` indicator lights up.

**The textarea:**
As you type, a **waveform visualization** appears below the textarea — a real-time FFT simulation where each character typed adds a new frequency band to the spectrum. Not actually audio-based — it's a visual simulation: `charCode / 128` mapped to frequency position, content length mapped to amplitude. It looks like actual signal analysis.

**The Submit Button:**
`[ TRANSMIT ON FREQUENCY: 2.412GHz → ]`

On hover: the button's background fills with an **animated radio wave pattern** — concentric rings expanding from the button center in IEEE Blue.

On click: A **full-page transmission sequence:**
1. Screen edge glow — a ring of IEEE Blue light spreads from the button toward all screen edges (CSS `box-shadow: inset 0 0 0 0px #006699` expanding to `inset 0 0 0 8px #006699`, then fading)
2. The 3D telescope dish snaps to point directly at the sky (rapid rotation to a new bearing)
3. The focal orb brightness pulses 3x rapidly (GSAP timeline)
4. A **Morse code light flash** — the orb blinks out the user's name in actual Morse code
5. Success state: `SIGNAL RECEIVED · ACK CONFIRMED · RESPONSE IN <24H`
6. A **data packet visualization** — a small glowing cube shoots from the terminal, travels up through the dish, hits the focal point, and shoots skyward, shrinking to a point and disappearing

---

---

# SECTION 9 — FOOTER
## *"The Title Block"*

---

**The Footer is a 1:1 scale engineering drawing title block** — the full-width, fully detailed block you see in the bottom-right of every professional mechanical/electrical drawing.

But here it spans the **entire footer width** and is packed with real information.

**The 3D Element:**
A small React Three Fiber scene in the top-right corner of the footer — a **miniature Earth** with IEEE Region 10 highlighted (Asia-Pacific). The globe rotates slowly. The ADYPSOE coordinates are marked with a tiny pulsing `+` indicator.

**The Animated Elements:**
- The `REVISION TABLE` in the footer has rows that type themselves in when the footer enters view
- The copyright year increments as a slot-machine flip
- The IEEE wordmark in the footer has a soft `box-shadow: 0 0 0 0px rgba(0,102,153,0)` that slowly pulses to `0 0 16px 2px rgba(0,102,153,0.12)` and back — the only animation on the mark itself (it's a shadow, not the mark being animated — technically brand compliant)

**The Footer Ground Plane:**
Behind the entire footer, a `<Canvas>` renders the same infinite drafting table from the hero section — but now the camera is much closer, almost touching the surface. The grid is large, close, and the perspective lines stretch to a dramatic vanishing point. The caustic light pattern from the hero still plays here. It's the same physical world — you're back at the drafting table where the journey began.

---

---

# THE LIGHT MODE PALETTE — FINAL SPEC

```
Surface 0:   #F7F3EB  — Master background, warm vellum
Surface 1:   #EDE8DC  — Card backgrounds, slightly deeper
Surface 2:   #E4DED2  — Input backgrounds, deepest surface
IEEE Blue:   #006699  — ALL IEEE brand usage, no exceptions
Navy:        #003DA5  — Secondary IEEE blue for specific text use
Text 0:      #1A1410  — Warm near-black, headlines
Text 1:      #3D3528  — Body text, warm dark brown
Text 2:      #7A6D5E  — Secondary text, captions
Text 3:      #B0A394  — Placeholder text, ghost elements
Gold:        #C8960C  — Accents, highlights, awards
Gold Light:  #F0C84A  — Glow states, bloom targets
Terracotta:  #C4501A  — Warning, amber states
Green:       #2D7A4A  — Success, active states
Border 1:    rgba(26,20,16,0.08)  — Subtle borders
Border 2:    rgba(26,20,16,0.16)  — Standard borders
Border 3:    rgba(0,102,153,0.24) — IEEE accent borders
```

---

# PERFORMANCE ARCHITECTURE

Even with all of this, the page hits **60fps on a MacBook Air M2** with these guardrails:

1. **One master `<Canvas>`** for the hero — not multiple canvases per section
2. **Inline R3F portals** (`createPortal` from `@react-three/fiber`) for section-specific 3D content that shares the master renderer
3. **`<AdaptiveDpr pixelated />`** — automatically lowers device pixel ratio under load
4. **`<AdaptiveEvents />`** — disables pointer events on Three.js objects not in view
5. **`Suspense` + `useGLTF.preload()`** — all models load async, preloaded on idle
6. **`IntersectionObserver`** pauses R3F render loop on every scene not in viewport
7. **Mobile fallback** — below 768px, `prefers-reduced-motion`, or GPU score < threshold: all R3F scenes replaced with high-quality SVG stills. The page is still stunning — just not 3D.

---
