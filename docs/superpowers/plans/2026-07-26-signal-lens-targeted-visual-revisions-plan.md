# The Signal Lens Targeted Visual Revisions Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` task-by-task. Every task requires a fresh implementer, an independent reviewer, a scoped fix loop when needed, and a commit.

**Goal:** Revise the existing internal Signal Lens Visual Lab so the instrument reads as a durable 2.5D optical object, the medium composition has a measured safe corridor, the entrance resolves by six seconds, the hero and method remain one optical system, and mobile removes unreadable telemetry.

**Architecture:** Keep the existing isolated `/visual-lab/signal-lens` route and its local approved copy. Refine the inline SVG into explicit structural groups with CSS-controlled material, occlusion, focal plane, phase, and responsive visibility. Reuse one shared path geometry contract across the hero and method transition so scroll continuity is visual and semantic, not a second decorative diagram.

**Tech stack:** Next.js App Router, React, TypeScript, CSS Modules, inline SVG, CSS animation, Vitest, Playwright. No new runtime dependency.

## Locked context

- Branch/worktree: `phase-1-signal-lens-visual-lab` in the existing linked worktree. Do not merge, push, or remove it.
- Visual direction: `docs/superpowers/specs/2026-07-25-living-observatory-visual-direction.md`.
- Preserve the asymmetric yoke, offset rectangular slit, four staggered plates, one input/four outputs, editorial serif headline, silver-blue/warm-white palette, mobile Lens-first crop, `LIVING` compact wordmark, and complete reduced-motion composition.
- Keep `/visual-lab/signal-lens` internal, `noindex,nofollow`, absent from sitemap and public navigation, and isolated from pending Observation content.
- Do not change public Homepage routes, add navigation/projects, use Three.js/WebGL/AI Guide/CMS/live data/external images, or create a new design/governance system.
- Review evidence from Task 1.12 confirms all five revision targets:
  - the instrument is predominantly stroked SVG paths/polygons and reads as a blueprint;
  - at 1024 px the copy ends at x=478 while the stage begins at x=428, so the required corridor is absent;
  - the 12-second frame retains yellow dashed paths and adds competing labels/status;
  - the method section redraws a separate transition after a large black gap;
  - mobile renders the desktop telemetry and plate labels at unreadable scale.
- Baseline source is clean at `5f73472`. Lint, Prettier, 136 Vitest tests, 20 non-capture Playwright tests, content/asset gates, and production build pass. The legacy capture test differs by 33 rasterized pixels only in the Chinese header glyph; treat this as a brittle exact-snapshot contract and replace it with the Task 1.13 capture contract rather than treating it as a visual source regression.

## Acceptance evidence workspace

Use the ignored task workspace:

`.superpowers/sdd/2026-07-26-signal-lens-targeted-visual-revisions-plan/`

Store ledgers and review packages there. Store the ten replacement screenshots and two WebM review recordings under its `review-artifacts/` directory. Nothing in that directory may be registered or copied into public assets.

### Task 1 · A: Give the Lens structural depth and material hierarchy

**Files:**

- Modify `src/features/signal-lens/SignalLensInstrument.tsx`
- Modify `src/features/signal-lens/SignalLensInstrument.module.css`
- Modify or create focused tests under `tests/unit/signal-lens-instrument*.test.*`
- Extend `tests/e2e/signal-lens-visual-lab.spec.ts` only for computed-style/structure assertions needed by this task

- [ ] Write failing tests that identify three weight classes, four filled plate surfaces, ordered plate occlusion/shadows, back-plane focal treatment, a three-part slit (metal frame, recessed chamber, depth edge), and a lens-local grid attenuation region.
- [ ] Run the focused tests and record the expected RED failure.
- [ ] Split the existing SVG into stable semantic material groups without changing the approved yoke, slit, plate, or signal-path geometry.
- [ ] Make yoke the heaviest structure, slit the second-heaviest, and plates/calibration/telemetry the lightest.
- [ ] Give all four plates low-opacity surfaces, explicit DOM paint order, narrow contact shadows, and 2–6 px focal-plane differences on rear plates.
- [ ] Build the slit from an external metal frame, inset black chamber, and visible depth edge. It must remain legible with animation and glow disabled.
- [ ] Reduce the reference-grid contrast inside the Lens body by at least half relative to the surrounding instrument field.
- [ ] Run focused unit/browser tests, lint the touched files, and commit `feat: give signal lens optical depth`.

**Acceptance:** DOM and computed styles prove the hierarchy; the static complete state shows material and occlusion without a large glow or external image.

### Task 2 · B: Establish the 1024 px safe corridor

**Files:**

- Modify `src/features/signal-lens/SignalLensHero.module.css`
- Modify `tests/e2e/signal-lens-visual-lab.spec.ts`

- [ ] Add a failing 1024×768 browser test measuring the horizontal gap between the visible headline box and the visible yoke/Lens box; require at least 56 px.
- [ ] Assert the headline remains three lines and retains its current medium font size.
- [ ] Run the focused test and record the expected RED failure.
- [ ] Narrow the medium Lens slightly and move it right while keeping the approved center intent, readable slit, actions, and subtitle.
- [ ] Verify the Lens does not overlap the headline, body copy, or actions at 1024×768 and that no horizontal overflow is introduced.
- [ ] Run focused responsive tests and commit `fix: protect signal lens medium corridor`.

**Acceptance:** Playwright reports the measured gap value at 1024×768 as at least 56 px; title line count and font size are unchanged from the pre-revision medium composition.

### Task 3 · C: Resolve discovery by six seconds and quiet the stable frame

**Files:**

- Modify `src/features/signal-lens/signalLensEntrance.ts`
- Modify `src/features/signal-lens/SignalLensInstrument.tsx`
- Modify `src/features/signal-lens/SignalLensInstrument.module.css`
- Modify `tests/unit/signal-lens-entrance.test.ts`
- Modify `tests/e2e/signal-lens-visual-lab.spec.ts`

- [ ] Add failing fake-timer/browser tests for capture → calibration → observation resolution by approximately 6 seconds and no new information after 6 seconds.
- [ ] Add failing assertions that yellow dashed scan paths exist only during the scan phase, complete paths use the silver-blue/warm-white system, and complete output opacity is 20–30% below the 4-second process frame.
- [ ] Add failing structure assertions that research-coordinate names are outside the Lens outline and `PUBLIC OBSERVATIONS · 0` is on an independent telemetry row.
- [ ] Run focused tests and record the expected RED failures.
- [ ] Re-time the milestones so the core discovery completes by approximately 6 seconds and 6–12 seconds contains only low-intensity calibration.
- [ ] Remove persistent yellow dashes from complete/reduced-motion states and avoid adding labels or paths after discovery.
- [ ] Keep pointer/focus response available without making it a required automatic story beat.
- [ ] Run focused tests and commit `fix: quiet signal lens observation state`.

**Acceptance:** 4-second frame shows active discovery; 6-second frame contains all final information; 12-second and reduced-motion frames are calm, readable, and contain no scan-yellow output.

### Task 4 · D: Connect Hero and method through one optical system

**Files:**

- Modify `src/features/signal-lens/SignalLensCoordinateGeometry.tsx`
- Modify `src/features/signal-lens/SignalLensHero.tsx`
- Modify `src/features/signal-lens/SignalLensHero.module.css`
- Modify `src/features/signal-lens/ResearchCoordinates.tsx`
- Modify `src/features/signal-lens/ResearchCoordinates.module.css`
- Modify focused unit and browser tests

- [ ] Add failing browser/structure tests for a 120–160 px optical transition band, a visible slit edge in that band, and shared path identities from the hero outputs to Presence, Perception, Expression, and Agency.
- [ ] Add a failing mobile assertion that the four hero outputs converge into one vertical observation axis before reaching the four coordinates.
- [ ] Run focused tests and record the expected RED failures.
- [ ] Remove the large empty black buffer between Hero and method.
- [ ] Extend the existing four output paths into the transition band; do not create an unrelated second decorative path family.
- [ ] Use the four desktop/medium paths as coordinate axes/column origins. On mobile, converge those same four path identities into one vertical observation axis and connect the four coordinates in order.
- [ ] Keep native scrolling and anchor behavior; do not pin or hijack scroll.
- [ ] Run focused tests and commit `feat: continue lens paths into method`.

**Acceptance:** scrolled screenshots show one continuous optical assembly across the fold, with the method section reading as the instrument’s next state rather than a separate page.

### Task 5 · E: Reduce mobile instrument information density

**Files:**

- Modify `src/features/signal-lens/SignalLensInstrument.tsx` only if stable label hooks are required
- Modify `src/features/signal-lens/SignalLensInstrument.module.css`
- Modify `src/features/signal-lens/SignalLensHero.module.css`
- Modify `src/features/signal-lens/ResearchCoordinates.module.css`
- Modify `tests/e2e/signal-lens-visual-lab.spec.ts`

- [ ] Add failing 390×844 tests proving `PLATE A–D`, micro dimensions, nonessential coordinate characters, and dense calibration labels are not visually rendered in normal and reduced-motion modes.
- [ ] Add failing computed-style/geometry assertions for approximately 25% heavier yoke/slit strokes and a 10–15% larger slit region relative to the mobile instrument, while the panel size and copy/action anchors remain protected.
- [ ] Run focused tests and record the expected RED failures.
- [ ] Apply mobile-only label suppression and weight/scale rules without changing desktop semantics or accessibility descriptions.
- [ ] Preserve all four plates through color, line, surface, and depth differences.
- [ ] Keep the independent Lens-first crop, compact wordmark, immediate actions, no hover dependency, and no horizontal overflow at 390 and 320 px.
- [ ] Apply the same simplification under reduced motion.
- [ ] Run focused tests and commit `fix: simplify signal lens mobile telemetry`.

**Acceptance:** mobile normal and reduced screenshots retain a strong yoke/slit silhouette, readable copy/actions, and materially less internal text without enlarging the panel or losing the four plates.

### Task 6 · F: Produce deterministic review screenshots and recordings

**Files:**

- Modify `playwright.config.ts`
- Modify `tests/e2e/signal-lens-visual-lab.spec.ts`
- Create or modify an internal-only capture test/script under `tests/e2e/`
- Write only ignored evidence under the Task 1.13 SDD workspace

- [ ] Replace the legacy exact-snapshot capture contract with a deterministic Task 1.13 capture contract that tolerates only platform text rasterization, not geometry drift.
- [ ] Add a failing assertion that the capture output is routed to this task’s ignored `review-artifacts` directory.
- [ ] Capture the required ten PNG states with the same filenames as Task 1.12: desktop 0s/4s/12s/scrolled, medium hero/scrolled, mobile hero/scrolled, desktop reduced, mobile reduced.
- [ ] Record one desktop WebM covering 0–12 seconds plus first scroll and one mobile WebM covering Hero plus first scroll.
- [ ] Verify all twelve files are present, non-empty, ignored by Git, and absent from public assets/Asset Registry.
- [ ] Run the focused capture suite and commit `test: capture targeted signal lens revisions`.

**Acceptance:** ten real screenshots and two playable recordings exist only in the ignored Task 1.13 review workspace, and ordinary Playwright verification no longer depends on accidental glyph raster identity.

### Task 7 · G: Final integration, boundary, and scope gate

**Files:** Modify only narrowly scoped tests or defects exposed by the gate.

- [ ] Run `npm run validate:content`.
- [ ] Run `npm run validate:assets`.
- [ ] Run ESLint and Prettier check.
- [ ] Run all Vitest tests.
- [ ] Run all Playwright tests.
- [ ] Run the production build.
- [ ] Run `git diff --check`.
- [ ] Verify the 1024 px corridor measurement is at least 56 px and 390 px has no horizontal overflow.
- [ ] Verify reduced motion is immediately complete/readable and contains no loop, scan, or pointer parallax.
- [ ] Verify the Visual Lab remains absent from sitemap/public navigation and imports no pending Observation content.
- [ ] Verify package dependencies contain no Three.js, WebGL wrapper, AI SDK, CMS, or other new dependency.
- [ ] Verify only the intended commits are present and tracked worktree status is clean; do not merge, push, or clean the linked worktree itself.
- [ ] If a gate exposes a defect, add a focused failing regression test first, apply one scoped fix, and obtain one scoped re-review before repeating the full gate.

**Acceptance:** all gates pass from fresh commands, the review evidence is complete and ignored, the branch remains unmerged/unpushed in the existing worktree, and the result is ready for a second visual review.

## Required final review

After Tasks A–G pass their scoped reviews, dispatch one fresh `gpt-5.6-terra` high-reasoning reviewer for complete code, specification, scope, screenshot, and recording review. Allow at most one scoped final fix wave, then repeat the affected review and every final gate.
