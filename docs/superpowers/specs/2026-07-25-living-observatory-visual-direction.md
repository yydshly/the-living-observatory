# The Living Observatory — Visual Direction Sprint

**Status:** Owner review candidate  
**Date:** 2026-07-25  
**Scope:** Public entrance visual direction only; no page implementation, project claims, 3D, AI Guide, live data, or CMS.

## Frozen frame

- The public entrance must explain an independent creator’s inquiry into living with intelligence before atmosphere becomes complex.
- Public routes may expose only `ready + published` Observations. The current public Observation count is zero.
- Generated imagery is atmosphere or presentation material, never project evidence.
- The first viewport must preserve direct reading, keyboard focus, reduced motion, static export, and a clear non-spatial path.
- Existing foundation remains authoritative: void `#050608`, deep field `#091019`, warm-white text, silver-blue instrument lines, display/body/telemetry type roles, 44 px targets, visible focus, and restrained motion bands.

## Shared public copy boundary

Each direction uses different wording but communicates the same verified facts: an independent creator is conducting an ongoing inquiry; the public layer contains no publishable Observation yet; no project capability or outcome is claimed.

## Direction A — The Signal Lens / 信号镜

### Concept and three-second read

The visitor faces a purpose-built observation instrument: a tall asymmetric black yoke holding four offset smoked-glass plates. A single warm-white filament enters from the upper right, bends through the plates, and exits as four thin calibrated paths. It is not a camera, portal ring, orb, or spaceship device. In three seconds the visitor sees a named observatory, a human thesis, and an instrument actively making an invisible signal legible. The site differs from a portfolio because the first object demonstrates its method—observe, separate, interpret—rather than advertising projects.

### Composition

**1440 × 900 desktop**

Visual center `(982, 438)`; instrument `x 760–1260 / y 96–790`; brightest rectangular slit `(1015, 405)`. Title `x 72 / y 244`, width `520`; eyebrow `y 204`, subtitle `y 474`, actions `y 620`. Wordmark `(40, 34)`; Method, Public status, About, EN/中文 at top right within 44 px. Protect an empty `x 610–735` corridor. Depth: near-black field and 2% grain → distant grid at 20% → rear plates with 6 px blur → sharp yoke/slit → near ticks moving at most 14 px → crisp interface. First sight: thesis; second: slit and paths; third: primary action.

**1024 px medium screen**

Visual center `(704, 346)`; instrument is 54% viewport width and never crosses `x 470`. Title `x 48 / y 190`, width `430`; actions remain visible by `y 655` at 768 px height. Wordmark stays left; EN/中文 and menu right; Method and status move into the accessible menu. Keep 32 px edges and a 56 px optical gap. Depth reduces to field → instrument → interface. First sight: headline; second: slit.

**390 px mobile**

Visual center `(274, 244)`; purpose-made 4:5 instrument crop `x 122–382 / y 68–382`; slit `(278, 226)`. Title `x 20 / y 346`, width `350`; subtitle ends near `y 625`; actions stack at `y 664/720` inside the first 844 px. Wordmark is a 44 px control at top left; language and menu sit right. Protect the upper-left `112 × 250` darkness. Use one still plus two SVG overlays and no parallax. First sight: instrument; second: headline.

### Formal hero copy

| Role | English | 中文 |
|---|---|---|
| Eyebrow | THE LIVING OBSERVATORY · ENTRY SIGNAL | THE LIVING OBSERVATORY · 入口信号 |
| Headline | Observe where intelligence meets everyday life. | 观察智能与日常生活相遇的地方。 |
| Subtitle | I build to understand how AI changes presence, perception, expression, and agency. Public observations appear only when their evidence is ready. | 我通过构建来理解 AI 如何改变在场、感知、表达与行动。只有证据完备的观察才会公开。 |
| Primary action | Enter the Observatory | 进入观测站 |
| Secondary action | Read the Method | 了解观察方法 |

### Motion timeline, 0–12 seconds

- `0–1s`: HTML copy, actions, wordmark, and a dark silhouette of the yoke are present at first paint; the slit is closed to a 1 px line.
- `1–2s`: a narrow white filament arrives from the upper-right boundary and stops at the first glass plate.
- `2–3s`: the filament refracts through four fixed angles; each plate becomes visible only when crossed by light.
- `3–4s`: eyebrow and headline rise 8 px into place; no typing effect.
- `4–5s`: subtitle and creator method fade in; the instrument remains still enough to read.
- `5–6s`: primary and secondary actions resolve from the same horizontal calibration line.
- `6–7s`: four outgoing paths settle at low intensity; labels `PRESENCE / PERCEPTION / EXPRESSION / AGENCY` appear beside their endpoints as research coordinates, not project claims.
- `7–8s`: one 800 ms scan travels across the slit, demonstrating observation rather than decoration.
- `8–9s`: pointer movement offsets the near ticks by up to 14 px and the glass plates by up to 6 px; the yoke never rotates.
- `9–10s`: proximity to the primary action sharpens the slit edge and increases line contrast by 12%; text does not move.
- `10–11s`: idle state holds; no repeated pulse or particle emission.
- `11–12s`: a single telemetry note appears: `PUBLIC OBSERVATIONS · 0`; it remains static and readable.
- Scroll or primary action: the plates separate along their existing axes, the slit expands into a full-width dark aperture, and the four paths become the grid of the next section. Standard duration 1.2 s; reduced motion uses a 150 ms opacity crossfade.

### First scroll transition

The hero compresses from 100vh to a 36vh instrument header. The four refracted paths straighten into a horizontal research coordinate. Beneath it, the first public section states the method: **Notice a signal → frame a human question → build an experiment → publish only supported observations.** A separate status line reads: **Public observations: 0 · Research remains internal until evidence and publication review are complete.** No project names, thumbnails, or empty cards appear.

### Asset list

| Asset ID | Name and use | Ratio / format | Generation brief | Class | Homepage |
|---|---|---|---|---|---|
| VD-A-01 | Signal Lens master; main instrument silhouette | 4:5 transparent PNG, 3200 px | Asymmetric museum-grade optical instrument, matte black yoke, four offset smoked-glass plates, one rectangular observation slit, etched measurement rails, warm-white filament, precise industrial design, isolated, no orb, no camera brand, no text, no spaceship controls | generated | Yes |
| VD-A-02 | Signal Lens wide plate; desktop depth layer | 16:9 transparent PNG | Same exact instrument identity as VD-A-01, oblique 18-degree view, separated front/rear optical plates, large transparent margins, restrained silver-blue reflections, no environment | generated | Yes |
| VD-A-03 | Refraction paths and calibration ticks | responsive SVG | Four exact paths leaving one slit, each with a distinct line pattern and endpoint; 1 px silver-blue strokes, no decorative network, no embedded content claims | presentation | Yes |
| VD-A-04 | Near-field glass caustic | 16:9 transparent WebP | Faint rectangular optical caustic created by layered glass, near-black and silver-blue, under 12% opacity, no flare, no rainbow gradient | generated | Yes |
| VD-A-05 | Mobile Signal Lens crop | 4:5 WebP | Same instrument from VD-A-01, slit positioned in upper-right safe area, strong dark negative space at upper left, no added objects | generated | Yes |

### Phase 1 technical fit

- CSS owns layout, depth variables, masks, opacity, focus states, and static responsive crops.
- SVG owns the filament, calibrated paths, endpoint labels, and the scroll-to-coordinate morph.
- Canvas 2D is optional for the single scan and glass-light sampling; the static SVG remains complete when Canvas is unavailable.
- GSAP coordinates the 0–12 s master timeline and first-scroll continuity; it must not pin or hijack scrolling.
- Framer Motion is limited to route/content presence and focus feedback; it does not duplicate the master timeline.
- Static export ships VD-A-01/02/05 plus SVG. Reduced motion shows the final instrument state immediately and crossfades to the method section. Mobile uses its own crop and no parallax.

### Risks

- Brand distinction: very high; a named, repeatable instrument can become the observatory’s long-term mark.
- Spatial immersion: high in 2.5D because plates, slit, and paths form measurable depth without simulating free camera movement.
- Readability: high if the empty `x 610–735` corridor is protected.
- Mobile: high after a dedicated crop; the vertical instrument naturally fits portrait screens.
- Performance: medium-low; two transparent images and one SVG are sufficient, while Canvas stays optional.
- Asset difficulty: medium; visual continuity across the master, wide view, and mobile crop requires one approved identity sheet.
- Template risk: low if the rectangular slit and asymmetric yoke remain dominant; it rises sharply if replaced by a glowing ring or generic glass sphere.

## Direction B — The Quiet Chamber / 静默观测舱

### Concept and three-second read

The visitor sees a full-height architectural cutaway of a private observation room: dark mineral floor, warm gray acoustic walls, one cantilevered desk, one narrow exterior slit, and no control-panel UI. A white signal enters through the slit and lands on a blank glass plate above the desk. The creator’s thesis sits in the unoccupied foreground. It feels unlike a portfolio because the visitor is invited into a place of inquiry, not shown a gallery of outputs.

### Composition

**1440 × 900 desktop**

Visual center is the illuminated plate `(936, 402)`; cutaway fills `x 550–1440`; doorway edge `x 640`. Title `x 72 / y 238`, width `500`; actions `y 620`; navigation stays on the outer black field. Protect the left 38% darkness and a 90 px headline-to-doorway gap. Depth: exterior → doorway → desk/plate → rear slit → distant haze. First sight: beam; second: headline.

**1024 px medium screen**

Chamber occupies the upper-right `58% × 62%`; visual center `(684, 310)`; title `(48, 410)`; actions above `y 720`. Use Direction A’s compact menu. The doorway becomes a diagonal boundary with a clean lower-left text field. Remove the foreground wall. First sight: beam; second: title.

**390 px mobile**

A frontal portrait section fills `x 0–390 / y 54–370`; plate center `(248, 218)`; title `x 20 / y 390`; actions from `y 684`; navigation stays on an opaque 54 px strip. This is a dedicated render, not a desktop crop. First sight: lit plate; second: headline.

### Formal hero copy

| Role | English | 中文 |
|---|---|---|
| Eyebrow | THE LIVING OBSERVATORY · OBSERVATION ROOM | THE LIVING OBSERVATORY · 观测室 |
| Headline | A room for studying how we live with intelligence. | 一个研究我们如何与智能共同生活的空间。 |
| Subtitle | An independent creator’s ongoing inquiry into presence, perception, expression, and agency. Only evidence-ready observations enter the public room. | 一位独立创造者对在场、感知、表达与行动的持续探索。只有证据完备的观察才进入公开空间。 |
| Primary action | Step Inside | 进入观测室 |
| Secondary action | Read the Method | 了解观察方法 |

### Motion timeline, 0–12 seconds

- `0–1s`: copy and actions render over the exterior field; chamber exists as a dark cutaway.
- `1–2s`: the rear slit opens from 2 px to 18 px and admits one narrow beam.
- `2–3s`: light moves across the mineral floor and stops on the suspended glass plate.
- `3–4s`: the plate reveals one etched observation axis; no data appears.
- `4–5s`: headline and subtitle fade from 70% to full opacity.
- `5–6s`: actions appear at the doorway edge.
- `6–7s`: the camera performs a 24 px lateral dolly, revealing the room’s thickness.
- `7–8s`: pointer movement changes the beam angle by no more than 2 degrees; surfaces do not float.
- `8–9s`: the desk reflection resolves, grounding scale and material.
- `9–10s`: the words `PUBLIC ROOM · NO RELEASED OBSERVATIONS` appear on the glass plate as interface text, not baked into the asset.
- `10–11s`: all architectural movement stops; only a 6-second light-intensity cycle remains.
- `11–12s`: primary-action focus brightens the doorway edge, showing the route inward.
- Scroll or primary action: the camera moves horizontally through the doorway; the glass plate becomes the reading surface for the method section. Reduced motion replaces the dolly with a 150 ms cut.

### First scroll transition

The cutaway wall moves left while the glass plate expands into an opaque reading surface. The next section shows the four-step Observation method and current public state. A thin architectural section line continues down the page, but no empty project bays are rendered.

### Asset list

| Asset ID | Name and use | Ratio / format | Generation brief | Class | Homepage |
|---|---|---|---|---|---|
| VD-B-01 | Quiet Chamber desktop cutaway | 16:9 WebP, 3200 px | Private observation room in precise architectural cutaway, dark mineral floor, warm gray acoustic wall, cantilevered desk, suspended blank glass plate, narrow exterior light slit, quiet human scale, no chairs shaped like spacecraft seats, no screens, no control panel, no people, no text | generated | Yes |
| VD-B-02 | Chamber foreground wall | 16:9 transparent PNG | Matching cutaway foreground wall and doorway only, matte charcoal material, clean alpha edge, no additional objects | generated | Yes |
| VD-B-03 | Signal beam and section markings | responsive SVG | One narrow ray entering a room, stopping at a plate, sparse architectural dimensions, no decorative rays | presentation | Yes |
| VD-B-04 | Mobile frontal chamber | 4:5 WebP | Same room identity viewed frontally for portrait composition, plate in upper-right safe area, dark lower field for text, no miniature furniture clutter | generated | Yes |

### Phase 1 technical fit

- CSS composes the cutaway, foreground wall, opaque text field, and responsive mobile redesign.
- SVG supplies the beam, slit, dimensions, and readable status layer.
- Canvas 2D is unnecessary; omitting it keeps the room visually stable.
- GSAP controls the shallow dolly and doorway-to-reading-surface transition without scroll pinning.
- Framer Motion handles text/action entrance and accessible route presence.
- Static export uses the rendered room and SVG. Reduced motion shows the fully lit room and cuts to the method. Mobile uses VD-B-04 rather than desktop cropping.

### Risks

- Brand distinction: high, especially for the intimate “private research space” idea.
- Spatial immersion: very high; architecture provides scale, enclosure, and a clear threshold.
- Readability: medium-high; full-bleed architecture can compete with copy if the left darkness is not protected.
- Mobile: medium; a dedicated render is mandatory because desktop perspective collapses in portrait.
- Performance: medium; full-viewport high-resolution layers require careful responsive delivery.
- Asset difficulty: high; desktop and mobile views must preserve identical room identity, geometry, and materials.
- Template risk: medium; it can drift into luxury sci-fi interior, game concept art, or a spaceship cockpit if the desk, slit, and absence of screens are not enforced.

## Direction C — The Trace Table / 迹线台

### Concept and three-second read

The hero is an oblique overhead view of a physical intelligence seismograph: a long black measurement table, an ivory archival strip moving under a fixed metal stylus, and four kinds of marks—pressure, cut, silver deposit, and fold. The strip runs diagonally across the viewport and records how an unseen signal changes when it touches human life. This is neither a waveform nor a data dashboard. It feels unlike a portfolio because the page begins with an act of recording and leaves the record visibly incomplete.

### Composition

**1440 × 900 desktop**

Visual center is the stylus contact `(862, 432)`; table runs `(520, 770)` to `(1310, 120)` with one ivory diagonal. Title `x 72 / y 176`, width `520`; actions `y 520`; status `(72, 822)`; navigation along the top. The strip never crosses the headline. Depth: floor shadow → table → strip → embossed marks → stylus/ruler. First sight: strip; second: thesis.

**1024 px medium screen**

Visual center `(650, 360)`; table rotates toward horizontal within `x 390–1000 / y 120–530`. Title `(48, 170)`, width `410`; actions `y 570`; reserve the lower 140 px for status and scroll cue. First sight: contact point; second: headline.

**390 px mobile**

The strip becomes a vertical register `x 226–336 / y 72–438`; contact `(278, 238)`; title `x 20 / y 356`, width `330`; actions from `y 650`; navigation occupies 54 px. Left-side black space protects the text. Use a dedicated top-down render. First sight: trace; second: headline.

### Formal hero copy

| Role | English | 中文 |
|---|---|---|
| Eyebrow | THE LIVING OBSERVATORY · TRACE 00 | THE LIVING OBSERVATORY · 迹线 00 |
| Headline | Follow the traces intelligence leaves in everyday life. | 追踪智能在日常生活中留下的痕迹。 |
| Subtitle | I turn questions about presence, perception, expression, and agency into observable experiments. Public findings appear only after evidence review. | 我把关于在场、感知、表达与行动的问题转化为可观察的实验。公开发现只在证据审核后出现。 |
| Primary action | Follow the Trace | 沿迹进入 |
| Secondary action | Read the Method | 了解观察方法 |

### Motion timeline, 0–12 seconds

- `0–1s`: table, stationary strip, copy, and actions render immediately; stylus is raised 6 px above the paper.
- `1–2s`: strip advances 34 px and stops under the stylus.
- `2–3s`: stylus descends and creates one pressure mark; a soft shadow confirms physical contact.
- `3–4s`: headline reveals in two groups aligned to the strip’s diagonal.
- `4–5s`: subtitle and actions enter; strip remains still for reading.
- `5–6s`: one silver deposit travels 80 px along the existing groove, then stops.
- `6–7s`: four mark types receive small labels: Presence, Perception, Expression, Agency.
- `7–8s`: pointer movement shifts only the ruler and stylus shadow by 6 px, preserving the table’s mass.
- `8–9s`: horizontal pointer position scrubs across the completed 80 px trace; it never fabricates new marks.
- `9–10s`: a cut in the paper reveals the near-black surface beneath, expressing uncertainty rather than failure decoration.
- `10–11s`: the strip advances another 16 px and stops at a blank region.
- `11–12s`: status reads `PUBLIC RECORD · 0 OBSERVATIONS`; the blank continuation remains visible.
- Scroll or primary action: the strip rotates upright and unrolls down the page; its four physical marks become section dividers for the Observation method. Reduced motion begins with the upright final state.

### First scroll transition

The archival strip becomes a vertical reading spine. Four labeled marks introduce the research coordinates, followed by the four-step Observation method and an explicit empty public state. The blank lower portion of the strip communicates that the record is open without producing empty cards or implied forthcoming releases.

### Asset list

| Asset ID | Name and use | Ratio / format | Generation brief | Class | Homepage |
|---|---|---|---|---|---|
| VD-C-01 | Intelligence seismograph table | 16:9 WebP, 3200 px | Oblique overhead museum-grade measurement table, matte black metal, ivory archival strip, fixed precision stylus, analog material details, pressure marks, cuts, silver deposits, folds, strong diagonal composition, no waveform screen, no stock chart, no text, no hands | generated | Yes |
| VD-C-02 | Archival strip isolated | 1:4 transparent PNG | Long ivory paper register with four distinct physical mark families and blank continuation, isolated, tactile fibers, no handwriting, no graphs, no symbols | generated | Yes |
| VD-C-03 | Stylus and ruler foreground | 16:9 transparent PNG | Matching metal stylus, calibrated ruler, and grounded shadow from VD-C-01, isolated, no electronic display | generated | Yes |
| VD-C-04 | Mobile vertical trace | 4:5 WebP | Direct overhead portrait composition of same table and strip, contact point in upper-right quadrant, black negative space on left, no added marks | generated | Yes |
| VD-C-05 | Coordinate labels and method ticks | responsive SVG | Four restrained labels and measurement ticks aligned to existing physical marks, 1 px instrument-line strokes, no invented data values | presentation | Yes |

### Phase 1 technical fit

- CSS owns the diagonal/vertical responsive compositions, masks, and paper-to-reading-spine layout.
- SVG owns labels, method ticks, and the transition between recorded marks and section dividers.
- Canvas 2D may render the short silver-deposit travel; the visual remains complete without it.
- GSAP coordinates paper advance, stylus contact, and the first-scroll unroll; no continuous scroll-driven scrubbing.
- Framer Motion handles copy and action entrance only.
- Static export uses the final recorded frame. Reduced motion removes stylus descent and paper travel. Mobile uses a top-down asset and vertical trace, not a scaled diagonal desktop table.

### Risks

- Brand distinction: high; the physical record can support future notes, case-study dividers, and social assets.
- Spatial immersion: medium; object depth is convincing, but the visitor observes a table rather than entering a place.
- Readability: very high because the visual is bounded by one diagonal and broad black fields.
- Mobile: high; the archival strip naturally becomes a vertical reading spine.
- Performance: low risk; mostly static imagery and short transforms.
- Asset difficulty: medium-high; mark families must look intentional and tactile, not like a generic waveform or stock data visual.
- Template risk: medium; without the physical stylus, cuts, deposits, and blank continuation it becomes a familiar timeline or audio visualizer.

## Comparative decision

| Criterion | Signal Lens | Quiet Chamber | Trace Table |
|---|---|---|---|
| First-glance identity | Highest: one named asymmetric instrument | High: memorable room, but less ownable as a mark | High: strong physical record motif |
| 2D / 2.5D completeness | Highest: transparent plates + SVG already express depth and method | High: convincing only with excellent architectural assets | High: simpler depth, more editorial than spatial |
| Truth without project media | Strong: observes an unnamed signal and exposes public count | Strong: the room can remain empty honestly | Strong: blank continuation makes incompleteness visible |
| Reading clarity | High | Medium-high | Highest |
| Mobile independence | High with a dedicated crop | Medium; requires a separate architectural render | High with a vertical register |
| Future 3D path | Direct: the same yoke, plates, slit, and paths become one GLB instrument | Direct but expensive: full room geometry and camera | Moderate: table can become 3D, but spatial navigation gains little |
| Long-term brand asset | Highest: usable as icon fragment, motion signature, map core, and physical object | Medium-high: better as a campaign environment than a compact mark | High: excellent editorial system, weaker as the Observatory’s central spatial object |

## Final recommendation — The Signal Lens

Choose **The Signal Lens** for the Visual Lab.

1. Its rectangular slit, asymmetric yoke, four optical plates, and refracted paths form a specific silhouette that can be recognized without color, copy, particles, or project imagery.
2. The object enacts the Observatory’s method. It receives one ambiguous signal and separates it into legible research coordinates, so motion explains the brand instead of decorating it.
3. It is already complete in 2D/2.5D: two rendered transparent plates, one SVG system, and controlled CSS depth are enough for a strong hero. Canvas remains optional.
4. It handles the current public truth cleanly. The outgoing paths can name research coordinates while the interface states `Public observations: 0`; no unreleased project enters the hero.
5. The mobile composition retains the same object and slit rather than replacing the idea with generic typography.
6. It has the cleanest Phase 3 upgrade path: the approved 2D instrument becomes a real 3D object while copy, paths, entry logic, and reduced-motion fallback remain unchanged.
7. It can become a long-lived personal brand device: the slit can act as a favicon crop, the four paths as a motion signature, and the full instrument as homepage, social, and event imagery.

Eliminate **The Quiet Chamber** for this sprint because its best quality—architectural immersion—depends on the hardest asset continuity problem. It also has the highest risk of resembling game environment art or a luxury sci-fi interior before the visitor understands the research method.

Eliminate **The Trace Table** for this sprint because it reads more like an editorial research archive than a spatial observatory. It is an excellent future Field Notes or process-section language, but its first-scroll logic does not create as strong a threshold into an Observation world.

## Visual Lab handoff for Terra

- Implement only the Signal Lens hero, its final reduced-motion state, and the first Method transition.
- Use VD-A-01 through VD-A-05 as the complete approved asset brief; keep all generated files classified as atmosphere/presentation, never evidence.
- Preserve the exact desktop, medium, and mobile centers and protected text corridors before tuning motion.
- Validate the static final frame first; then add the 0–12 s sequence; then add the first-scroll continuity.
- The lab succeeds when a static screenshot communicates “observatory + human inquiry,” the CTA is usable before motion, and no pending Observation appears in navigation, copy, metadata, or imagery.

## Self-check

- Every hero has a defined physical subject, composition, material, light source, camera behavior, and entry transition.
- All asset entries include identity, use, ratio, delivery type, generation brief, governance class, and public eligibility.
- Public copy contains no product capability, outcome, adoption, commercial, or user-value claim.
- The three directions differ in instrument, architecture, and recording-table metaphors, not only palette.
- All unresolved-item markers and filler content have been removed.
- The selected direction can be implemented by Terra within the Phase 1 static, accessible, 2D/2.5D boundary.
