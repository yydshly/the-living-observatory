# Mobile Axis / CTA Separation Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Separate the mobile observation axis from the CTA boundary while preserving Signal Lens continuity, accessibility, responsive composition, and the approved small stable-state polish.

**Architecture:** Keep the existing Signal Lens component structure and shared optical contract. Move the mobile hero handoff and method axis into one viewport-aligned coordinate space, narrow only the mobile CTA controls, and express stable/calibration differences through the existing entrance phase. Add behavior-level Playwright and Vitest coverage before changing production code.

**Tech Stack:** Next.js 16 static export, React 19, TypeScript 5.9, CSS Modules, SVG, Vitest, Playwright.

## Global Constraints

- Work only in the existing linked worktree on branch `phase-1-signal-lens-visual-lab`.
- Do not merge, push, clean the worktree, or modify the formal Homepage.
- Do not change desktop or 1024px composition, approved brand copy, the Lens-first mobile composition, the compact `LIVING` wordmark, or Reduced Motion completeness.
- Do not add dependencies, external assets, routes, navigation, project content, or governance systems.
- At 390 × 844, the mobile observation axis must render at x = 376–380px, the visible CTA right edge at x = 352–356px, and their horizontal gap at least 20px.
- At 320px width, the observation axis and CTA must not overlap, their horizontal gap must be at least 20px, and the page must have no horizontal overflow.
- The axis must remain continuous from the Hero handoff through the research-coordinate transition; it must not be hidden, clipped, or moved into the text column.
- CTA targets must remain at least 44px high and keyboard reachable.
- Stable long-output path contrast must decrease by 12–18%; method transition path contrast must decrease by 10–15%.
- Public status and research coordinates must become visible in the same entrance phase.
- `Y-18`, `X+42`, `R.04`, `0 / 0`, and `PLATE A–D` may appear during calibration but must not appear in the complete/reduced-motion stable frame.
- Review PNGs belong only in `.superpowers/sdd/2026-07-26-mobile-axis-cta-separation-polish-plan/review-artifacts`.

---

### Task 1: Mobile axis separation and approved stable-state polish

**Files:**
- Modify: `src/features/signal-lens/SignalLensCoordinateGeometry.tsx`
- Modify: `src/features/signal-lens/ResearchCoordinates.tsx`
- Modify: `src/features/signal-lens/ResearchCoordinates.module.css`
- Modify: `src/features/signal-lens/SignalLensHero.module.css`
- Modify: `src/features/signal-lens/SignalLensInstrument.tsx`
- Modify: `src/features/signal-lens/SignalLensInstrument.module.css`
- Modify: `tests/unit/signal-lens-instrument.test.tsx`
- Modify: `tests/e2e/signal-lens-visual-lab.spec.ts`
- Create: `tests/e2e/signal-lens-mobile-axis-polish.spec.ts`

**Interfaces:**
- Consumes: the existing `signalLensOpticalContract`, `SignalLensHandoffPaths`, `SignalLensMethodPaths`, `SignalLensInstrument`, `SignalLensEntrancePhase`, and `data-signal-lens-*` testing hooks.
- Produces: one continuous mobile optical axis, stable CTA/axis separation at 390px and 320px, stable-phase diagnostic suppression, synchronized public telemetry, and four ignored review screenshots.

- [ ] **Step 1: Add the failing mobile geometry regression test**

  In `tests/e2e/signal-lens-visual-lab.spec.ts`, add a test that measures real rendered geometry at 390 × 844 and 320 × 844. For both normal and Reduced Motion at 390px, derive the observation-axis screen x-coordinate from a visible mobile handoff path or mobile observation-axis SVG path, derive each CTA right edge from `getBoundingClientRect()`, and assert:

  ```ts
  expect(axisX).toBeGreaterThanOrEqual(376);
  expect(axisX).toBeLessThanOrEqual(380);
  expect(ctaRight).toBeGreaterThanOrEqual(352);
  expect(ctaRight).toBeLessThanOrEqual(356);
  expect(axisX - ctaRight).toBeGreaterThanOrEqual(20);
  ```

  At 320px, assert the axis-to-CTA gap is at least 20px, each CTA height is at least 44px, and `scrollWidth <= 320`. Use the real rendered SVG and links; do not assert source strings or mock geometry.

- [ ] **Step 2: Run the new test and verify RED**

  Run only the new Playwright test against the current implementation. It must fail because the current mobile axis and CTA right edge are visually coincident, not because of server setup, a missing selector, or a timeout. Record the measured current axis x, CTA right edge, and gap in the task report.

- [ ] **Step 3: Add failing phase and visual-weight tests**

  Update `tests/unit/signal-lens-instrument.test.tsx` so the real rendered component proves:

  - `coordinates` renders both coordinate readings and `PUBLIC OBSERVATIONS · 0`;
  - `calibration` still renders `PLATE A–D` and the four diagnostic readouts;
  - `complete` omits the visible plate labels and diagnostic readouts while retaining plate surfaces, yoke, slit, coordinate readings, and public status.

  Extend the browser test to read computed opacity in the complete state and assert:

  ```ts
  expect(stableOutputOpacity).toBeGreaterThanOrEqual(0.615);
  expect(stableOutputOpacity).toBeLessThanOrEqual(0.66);
  expect(methodPathOpacity).toBeGreaterThanOrEqual(0.85);
  expect(methodPathOpacity).toBeLessThanOrEqual(0.9);
  ```

- [ ] **Step 4: Run the phase and opacity tests and verify RED**

  Run the changed Vitest file and the named Playwright test. Confirm failures specifically show late public telemetry, diagnostics remaining in the complete frame, and current path opacity exceeding the approved range.

- [ ] **Step 5: Implement the minimal shared-axis and CTA change**

  Preserve all desktop and medium optical values. For the mobile contract:

  - align the Hero handoff endpoint and the method observation axis at approximately viewport x = 378px at 390px width;
  - use a viewport-wide mobile transition coordinate space so the Hero endpoint, method convergence, observation axis, and coordinate connections remain joined at both 390px and 320px;
  - keep research-coordinate connection endpoints aligned with the existing 20px mobile content inset;
  - narrow only the two mobile CTA controls so their right edge is approximately viewport x = 354px at 390px and maintains at least 20px separation at 320px;
  - do not change headline, subtitle, copy position, action order, or target height.

- [ ] **Step 6: Implement the minimal stable-state polish**

  Reuse the existing entrance phases:

  - expose public telemetry when `coordinates` is reached, matching the research-coordinate phase;
  - retain diagnostic labels during `calibration`;
  - omit `PLATE A–D` and `Y-18`, `X+42`, `R.04`, `0 / 0` in `complete`;
  - set stable Lens output opacity to approximately `0.64`;
  - set stable Hero handoff opacity to approximately `0.85`;
  - set method transition path opacity to approximately `0.86`;
  - keep scan-state yellow transient and keep stable/reduced paths silver-blue or warm white.

- [ ] **Step 7: Verify GREEN and protect desktop/medium**

  Run the changed Vitest and Playwright tests. Then run the existing 1440px and 1024px anchor/corridor/continuity tests and confirm their measured geometry is unchanged. Confirm keyboard focus reaches both CTA links and both remain at least 44px high.

- [ ] **Step 8: Generate the four scoped review artifacts**

  Create `tests/e2e/signal-lens-mobile-axis-polish.spec.ts` to capture:

  - `signal-lens-mobile-hero.png` at 390 × 844 in complete stable state;
  - `signal-lens-mobile-scrolled.png` at 390 × 844 after the first scroll;
  - `signal-lens-mobile-reduced-motion.png` at 390 × 844;
  - `signal-lens-mobile-320-hero.png` at 320 × 844.

  Save them under `.superpowers/sdd/2026-07-26-mobile-axis-cta-separation-polish-plan/review-artifacts`. Assert every file is non-empty, ignored by Git, absent from `public`, and absent from the Asset Registry.

- [ ] **Step 9: Run complete verification**

  Run, with fresh output:

  ```text
  content readiness gate
  asset governance gate
  ESLint
  Prettier check
  all Vitest tests
  all Playwright tests
  production build
  git diff --check
  sitemap and public-navigation boundary tests
  pending Observation leak tests
  ```

  Inspect all four PNGs at original resolution. Confirm 390px and 320px axis/CTA separation, Lens-first composition, CTA readability, continuous axis, and Reduced Motion completeness.

- [ ] **Step 10: Commit the scoped implementation**

  Stage only the Task 1.14 production files, tests, and this plan if it is not already committed. Do not stage ignored review artifacts. Commit with:

  ```text
  fix: separate mobile signal axis from actions
  ```

  Write the full implementation report to the SDD workspace and return only status, commit hash, concise test summary, and concerns.
