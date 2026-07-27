# The Signal Lens Visual Lab Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development task-by-task. Each task requires a fresh implementer, scoped independent review, and a commit.

**Goal:** Build an internal, reviewable 2D/2.5D Signal Lens prototype at `/visual-lab/signal-lens` without changing public pages or exposing pending Observation content.

**Architecture:** A static App Router route composes semantic hero, SVG instrument, CSS depth layers, and optional Canvas 2D scan enhancement. Its copy and research coordinates are local, approved brand facts; it imports neither internal Observation features nor content records. Motion is progressive enhancement and has a complete reduced-motion final state.

**Tech stack:** Next.js App Router, React, TypeScript, CSS Modules, inline SVG, Canvas 2D, CSS, GSAP or Framer Motion only when justified, Vitest, Playwright.

## Global constraints

- Route is internal only: `/visual-lab/signal-lens`, `noindex,nofollow`, absent from sitemap and public navigation.
- Do not modify `/`, `/en`, `/zh`, public route copy, public content queries, or pending Observation records.
- Use the approved Signal Lens copy verbatim in English and Simplified Chinese; no project capability, outcome, user, or commercial claim.
- No Three.js, WebGL, AI SDK, CMS, live data, login, external images, or unapproved dependency.
- Asset Registry records every new visual-lab asset as draft presentation/generated material; no asset is evidence or an Observation reference.
- Text, controls, and scroll work immediately. Reduced motion shows the stable final instrument with no camera travel, loop, parallax, or deferred reading.
- Cover desktop 1440×900, medium 1024×768, mobile 390×844, keyboard access, no horizontal mobile overflow, and screenshot evidence stored only under this plan’s ignored SDD workspace.

## File map

| Area | Paths | Responsibility |
|---|---|---|
| Internal route | `app/visual-lab/signal-lens/page.tsx` | Metadata and isolated page composition |
| Feature contract | `src/features/signal-lens/SignalLensVisualLab.tsx`, `copy.ts` | Local approved copy, language preview, semantic sections |
| Instrument | `SignalLensInstrument.tsx`, `SignalLensInstrument.module.css`, optional `SignalScanCanvas.tsx` | Physical yoke, plates, slit, signal, scan, pointer feedback |
| Hero and transition | `SignalLensHero.tsx`, `SignalLensHero.module.css`, `ResearchCoordinates.tsx` | Responsive hero, 0–12 s sequence, first-scroll method section |
| Asset governance | `src/assets/schema.ts`, `registry.ts`, `validation.ts`, `public/assets/presentation/*` | Draft, non-Observation presentation asset registration |
| Tests | `tests/unit/signal-lens-*.test.*`, `tests/e2e/signal-lens-visual-lab.spec.ts` | Route, copy, boundary, reduced-motion, responsiveness, screenshots |

### Task 1: Route isolation and metadata shell

**Files:** Create route and route/unit browser boundary tests.

- [ ] Write failing tests for a directly accessible visual-lab route, `noindex,nofollow`, no sitemap URL, no public-navigation link, and no Observation-content imports.
- [ ] Verify the tests fail because the route does not exist.
- [ ] Create the route with explicit internal metadata and a semantic empty feature mount; do not alter public routes.
- [ ] Re-run focused tests and commit `feat: add isolated signal lens visual lab route`.

### Task 2: Draft presentation asset registration

**Files:** Modify asset schema/validation/registry and tests; create only local procedural SVG support files under the existing `/assets/presentation/` convention.

- [ ] Write failing governance tests for a draft Signal Lens presentation asset with no Observation association and for rejection of evidence usage.
- [ ] Verify the current registry contract rejects the valid visual-lab record.
- [ ] Extend the existing registry contract narrowly: an empty association is valid only for draft presentation material; register the local Signal Lens calibration asset with original source, public boundary, alt text, and draft status.
- [ ] Re-run focused asset tests and commit `feat: register signal lens presentation assets`.

### Task 3: Semantic Signal Lens instrument

**Files:** Create instrument component, instrument CSS, unit tests.

- [ ] Write failing render tests for a labelled asymmetric yoke, four optical plates, rectangular slit, four named coordinate paths, and no generic orb/canvas-only fallback.
- [ ] Verify tests fail because the component is absent.
- [ ] Implement a real inline SVG/CSS instrument with stable semantic labels and a static final state.
- [ ] Re-run focused tests and commit `feat: build signal lens instrument`.

### Task 4: Hero composition and approved bilingual copy

**Files:** Create hero/copy components and tests; compose the route.

- [ ] Write failing tests for exact approved EN/ZH eyebrow, headline, subtitle, primary action, secondary action, and local language preview control.
- [ ] Verify tests fail against the route shell.
- [ ] Compose the 1440/1024/390 Signal Lens layout with protected text corridor and no Observation imports.
- [ ] Re-run focused tests and commit `feat: compose signal lens hero`.

### Task 5: Timed entrance and pointer focus

**Files:** Create motion controller or hooks, optional Canvas scan, tests.

- [ ] Write failing fake-timer and browser tests for immediate readable copy, layered 0–12 s progression, stable completion, pointer depth feedback, and primary-action focus feedback.
- [ ] Verify the tests fail before motion behavior exists.
- [ ] Implement nonblocking time-state transitions and bounded pointer response; preserve immediate scroll and interaction.
- [ ] Re-run focused tests and commit `feat: animate signal lens entrance`.

### Task 6: First-scroll research-coordinate transition

**Files:** Create ResearchCoordinates component/CSS and tests.

- [ ] Write failing tests for visible approved method content after first scroll, four research coordinates, Build to Understand, and honest public state with zero released observations.
- [ ] Verify tests fail because the section is absent.
- [ ] Implement the slit-to-coordinate visual transition without cards, project names, or pending content.
- [ ] Re-run focused tests and commit `feat: add signal lens method transition`.

### Task 7: Responsive visual system

**Files:** Modify feature CSS and add viewport tests.

- [ ] Write failing browser tests for 1440×900, 1024×768, and 390×844 compositions, immediately visible mobile actions, and no horizontal overflow.
- [ ] Verify 390 px fails before mobile-specific composition rules exist.
- [ ] Implement the approved desktop, medium, and dedicated mobile geometry; mobile must not rely on hover or device orientation.
- [ ] Re-run focused tests and commit `feat: adapt signal lens for responsive screens`.

### Task 8: Reduced motion and keyboard accessibility

**Files:** Modify feature components/CSS and add unit/browser tests.

- [ ] Write failing tests for reduced-motion stable final state, no looping scan/parallax, immediately usable text/actions, visible keyboard focus, and keyboard reachable language/action controls.
- [ ] Verify these tests fail before accessibility behavior exists.
- [ ] Implement reduced-motion branches and semantic focus order without removing information.
- [ ] Re-run focused tests and commit `feat: make signal lens accessible`.

### Task 9: Visual acceptance automation and review artifacts

**Files:** Extend Playwright suite and this plan’s ignored SDD workspace only.

- [ ] Write failing Playwright coverage for required time-state, scrolled, mobile, and reduced-motion screenshots.
- [ ] Verify screenshot assertions fail before capture paths are configured.
- [ ] Capture 1440 initial/4 s/12 s/scrolled, 1024 hero/scrolled, 390 hero/scrolled, and desktop/mobile reduced-motion images into the task workspace review-artifacts directory; assert route isolation and visual-lab boundary conditions.
- [ ] Re-run focused browser suite and commit `test: capture signal lens visual lab review states`.

### Task 10: Integration and release gate

**Files:** Modify only tests or narrowly scoped implementation defects found during integration.

- [ ] Run Content Gate, Asset Gate, lint, format, Vitest, Playwright, production build, dependency scan, diff check, and tracked-worktree audit.
- [ ] Add a failing regression test before each implementation correction found by the gate.
- [ ] Resolve only load-bearing Signal Lens defects; do not alter formal homepage or public content architecture.
- [ ] Re-run the full gate and commit `test: verify signal lens visual lab` if an integration change is required.

## Acceptance mapping

- Tasks 1–2 establish route and asset boundaries.
- Tasks 3–5 implement the physical Signal Lens and 0–12 second experience.
- Tasks 6–8 establish honest research content, responsive behavior, reduced motion, and keyboard access.
- Tasks 9–10 produce the required screenshots and final proof without publishing the prototype.
