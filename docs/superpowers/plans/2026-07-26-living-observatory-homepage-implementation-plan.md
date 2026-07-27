# The Living Observatory Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adapt the approved Signal Lens visual language into truthful, bilingual, statically exported public Homepages at `/en` and `/zh` while the public Observation and Field Note counts remain zero.

**Architecture:** Public routes render a server-composed `Homepage` from a typed bilingual content record and a narrow public-state adapter. The public Hero reuses only content-neutral Signal Lens geometry and optical assembly primitives; Visual Lab copy, diagnostics, telemetry, timeline, and route shell remain in their internal wrapper. Semantic HTML is complete before client enhancement, while a dedicated 2.4-second public timeline adds restrained SVG/CSS motion.

**Tech Stack:** Next.js 16 App Router static export, React 19, TypeScript 5.9, CSS Modules and design tokens, inline SVG, Zod-backed content access, Vitest, Playwright, ESLint, and Prettier.

## Global Constraints

- Work only on branch `phase-1-homepage-signal-lens` in its isolated worktree.
- Public Homepage routes are `/en` and `/zh`; `/` redirects to `/en`.
- `/en/index` and `/zh/index` remain compatibility routes that redirect to their locale Homepage and never duplicate content.
- `/visual-lab/signal-lens` remains directly addressable, `noindex, nofollow`, absent from sitemap and public navigation, and visually regression-tested.
- Current public truth is zero ready, published Observations and zero published Field Notes.
- Observation data may enter the Homepage only through `getPublicObservations()`, which enforces `readiness: 'ready'` and `publicationStatus: 'published'`.
- Field Note status may enter only through a named public query that returns `publicationStatus: 'published'` notes and rejects links to non-public Observations.
- Never import `contentRegistry`, pending records, internal queries, Observation Registry views, or prototype content from a public Homepage module.
- Never render pending project names, project cards, internal counts, prototype links, private media, product claims, metrics, or research results.
- The only V1 public contact is `https://github.com/yydshly`; do not add email, `mailto:`, forms, API routes, server actions, or contact services.
- Primary CTA is `Read the Method` / `了解观察方法` and targets `#method`.
- Secondary CTA is `About the Observer` / `认识观察者` and targets `#observer`.
- Preserve the asymmetric yoke, eccentric slit, four plates, one input/four outputs, editorial serif title, silver-blue/warm-white palette, optical continuity, and Lens-first mobile composition.
- Remove public-facing Visual Lab diagnostics: `ENTRY SIGNAL`, `Enter the Observatory`, `PLATE A–D`, `Y-18`, `X+42`, `R.04`, `0/0`, `SIGNAL SLIT`, `YOKE / 01`, prototype metadata, and internal-review wording.
- Do not add Three.js, WebGL, Canvas-dependent meaning, AI SDKs, AI Guide, CMS, live data, analytics, audio, authentication, or backend services.
- Use existing tokens from `src/styles/tokens.css` and motion preferences from `src/styles/motion.css`; minimum interactive target is `44 × 44 CSS px`.
- Text, navigation, links, zero states, and research coordinates must remain complete with JavaScript disabled and under `prefers-reduced-motion: reduce`.
- Standard public motion completes by `2.40 s`; no loop, pulse, particle emission, camera drift, scroll pinning, or scroll hijacking follows.
- At 1024 × 768, headline bounds and visible Lens bounds retain at least `56 px`.
- At 390 × 844, the mobile observation axis and each CTA edge retain at least `24 px`, exceeding the required `20 px`.
- At 320 px, the document has no horizontal overflow and every control remains at least `44 px` high.
- The Homepage uses only programmatic SVG/CSS already represented by source code; it does not publish the draft Visual Lab SVG asset or add external media.
- Every task follows red → minimal green → focused verification → independent review → independent commit.

## Authoritative Inputs

- `docs/superpowers/specs/2026-07-26-living-observatory-homepage-adaptation-design.md`
- `docs/superpowers/specs/2026-07-25-living-observatory-design.md`
- `docs/superpowers/specs/2026-07-25-living-observatory-visual-direction.md`
- `docs/design-system.md`
- `docs/public-content-boundary.md`
- Owner-approved public profile: `https://github.com/yydshly`

## File and Interface Map

| File | Responsibility |
|---|---|
| `src/features/homepage/content.ts` | Complete bilingual static copy, section IDs, CTA targets, and approved GitHub URL |
| `src/features/homepage/publicState.ts` | Converts named public queries into counts without exposing records |
| `src/features/homepage/Homepage.tsx` | Server composition and semantic section order |
| `src/features/homepage/HomepageHeader.tsx` | Skip link, public navigation, native mobile disclosure, and locale links |
| `src/features/homepage/HomepageHero.tsx` | Public-only client enhancement, CTA focus feedback, and 2.4-second timeline |
| `src/features/homepage/homepageSignalLensEntrance.ts` | Public motion milestones and one-shot timer controller |
| `src/features/homepage/HomepageOpticalHandoff.tsx` | Public Hero-to-coordinate path continuity |
| `src/features/homepage/HomepageResearchCoordinates.tsx` | Living with Intelligence proposition and four bilingual research coordinates |
| `src/features/homepage/HomepageMethod.tsx` | `#method` four-step Build to Understand sequence |
| `src/features/homepage/PublicObservationsZeroState.tsx` | Approved bilingual zero state guarded by public Observation count |
| `src/features/homepage/FieldNotesZeroState.tsx` | Approved bilingual zero state guarded by public Field Note count |
| `src/features/homepage/AboutObserver.tsx` | `#observer` first-person creator statement |
| `src/features/homepage/PublicContact.tsx` | `#contact` GitHub-only public contact |
| `src/features/homepage/HomepageFooter.tsx` | Brand close and locale links |
| `src/features/homepage/metadata.ts` | Locale metadata, canonical paths, and language alternates |
| `src/features/signal-lens/SignalLensOpticalAssembly.tsx` | Shared content-neutral yoke, slit, plates, filament, scan, and output paths |
| `app/[locale]/page.tsx` | Static locale page and metadata entry point |
| `app/[locale]/index/page.tsx` | Locale compatibility redirect |
| `scripts/verify-homepage-export.mjs` | Built-output release boundary verification |

## Stable Public Interfaces

```ts
export const homepageLocales = ['en', 'zh'] as const;
export type HomepageLocale = (typeof homepageLocales)[number];

export type HomepageContent = {
  locale: HomepageLocale;
  navigation: readonly { href: `#${string}`; label: string }[];
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryAction: { label: string; href: '#method' };
    secondaryAction: { label: string; href: '#observer' };
    figureDescription: string;
  };
  proposition: { heading: string; body: string };
  coordinates: readonly {
    id: 'presence' | 'perception' | 'expression' | 'agency';
    index: '01' | '02' | '03' | '04';
    label: string;
    description: string;
  }[];
  method: {
    heading: string;
    steps: readonly [string, string, string, string];
  };
  observationsZero: { heading: string; body: string };
  fieldNotesZero: { sectionLabel: string; heading: string; body: string };
  observer: { heading: string; body: string; supportingLabel: string };
  contact: {
    heading: string;
    body: string;
    linkLabel: string;
    href: 'https://github.com/yydshly';
  };
  footer: string;
};

export type HomepagePublicState = {
  publicObservationCount: number;
  publicFieldNoteCount: number;
};
```

## Execution Model Assignment

| Work | Implementation model | Independent review |
|---|---|---|
| Multi-file optics, animation, route boundary, metadata, and final integration | 5.6 Terra, high reasoning | 5.6 Terra |
| Single component, focused CSS, fixture, or test | 5.3 Codex Spark; use 5.6 Terra when Spark is unavailable | 5.6 Terra |
| Final visual material review | No implementation | 5.6 Sol, high reasoning |

---

### Task 1: Bilingual Homepage Content and Public-State Interface

**Execution model:** 5.3 Codex Spark; use 5.6 Terra if Spark is unavailable.

**Files:**
- Create: `src/features/homepage/content.ts`
- Create: `src/features/homepage/publicState.ts`
- Modify: `src/content/access.ts`
- Modify: `tests/unit/public-content-boundary.test.ts`
- Modify: `tests/unit/public-route-import-boundary.test.ts`
- Create: `tests/unit/homepage-content.test.ts`

**Interfaces:**
- Consumes: `getPublicObservations(): Observation[]`, `ContentRegistry`, and validated `FieldNote` records.
- Produces: `HomepageLocale`, `HomepageContent`, `homepageLocales`, `isHomepageLocale(value: string)`, `getHomepageContent(locale: HomepageLocale)`, `getPublicFieldNotes()`, and `getHomepagePublicState(): HomepagePublicState`.
- Boundary: `getHomepageContent` contains no content-registry import. `publicState.ts` imports only named public access functions.

- [ ] **Step 1: Write failing content and public-access tests**

```ts
expect(getHomepageContent('en').hero.primaryAction).toEqual({
  label: 'Read the Method',
  href: '#method',
});
expect(getHomepageContent('zh').hero.secondaryAction).toEqual({
  label: '认识观察者',
  href: '#observer',
});
expect(getHomepageContent('en').contact.href).toBe('https://github.com/yydshly');
expect(JSON.stringify(homepageContentByLocale)).not.toContain(
  'INTERNAL_PENDING_CONTENT_SENTINEL',
);
expect(getHomepagePublicState()).toEqual({
  publicObservationCount: 0,
  publicFieldNoteCount: 0,
});
```

Extend the content-boundary fixture so one published note linked only to a ready, published Observation is public, while notes linked to draft or unlisted Observations are excluded.

- [ ] **Step 2: Run the focused tests and verify red**

Run:

```bash
npm test -- tests/unit/homepage-content.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts
```

Expected: FAIL because `src/features/homepage/content.ts`, `publicState.ts`, and `getPublicFieldNotes` do not exist.

- [ ] **Step 3: Implement the typed bilingual content**

Create the exact `HomepageContent` structure from the approved specification. Store the Owner-approved GitHub URL as the literal type and value:

```ts
const publicGithubUrl = 'https://github.com/yydshly' as const;

export function isHomepageLocale(value: string): value is HomepageLocale {
  return homepageLocales.includes(value as HomepageLocale);
}

export function getHomepageContent(locale: HomepageLocale): HomepageContent {
  return homepageContentByLocale[locale];
}
```

Use the approved English and Chinese zero-state text verbatim. Do not include alternate project-oriented actions or any unpublished mission name.

- [ ] **Step 4: Add the minimum public Field Note query and state adapter**

Inside `createContentAccess`, derive public Field Notes only when:

```ts
note.publicationStatus === 'published' &&
note.relatedObservationIds.every((id) => publicObservationIds.has(id))
```

A published note with no related Observation IDs is allowed. Export only:

```ts
getPublicFieldNotes(): FieldNote[]
```

Add `getPublicFieldNotes` to the public-route named-import allowlist. `getHomepagePublicState()` returns counts only and never returns titles, bodies, IDs, or internal state.

- [ ] **Step 5: Run focused tests and verify green**

Run:

```bash
npm test -- tests/unit/homepage-content.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts
```

Expected: PASS; current Homepage state is exactly `{ publicObservationCount: 0, publicFieldNoteCount: 0 }`.

- [ ] **Step 6: Run governance gates**

Run:

```bash
npm run validate:content
npm run validate:assets
```

Expected: both commands exit 0; no registry or asset record changes.

- [ ] **Step 7: Independent review and commit**

Reviewer verifies exact bilingual copy, the GitHub literal, and that public modules cannot access internal records.

```bash
git add src/features/homepage/content.ts src/features/homepage/publicState.ts src/content/access.ts tests/unit/homepage-content.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts
git commit -m "feat: define public homepage content"
```

---

### Task 2: Extract Content-Neutral Signal Lens Optical Primitives

**Execution model:** 5.6 Terra, high reasoning.

**Files:**
- Create: `src/features/signal-lens/SignalLensOpticalAssembly.tsx`
- Modify: `src/features/signal-lens/SignalLensInstrument.tsx`
- Modify: `src/features/signal-lens/SignalLensInstrument.module.css`
- Modify: `tests/unit/signal-lens-instrument.test.tsx`
- Create: `tests/unit/signal-lens-optical-assembly.test.tsx`

**Interfaces:**
- Consumes: `SignalLensRectangularSlit`, `SignalLensRefractedPaths`, and existing CSS material classes.
- Produces:

```ts
export type SignalLensOpticalAssemblyProps = {
  calibrated: boolean;
  composition?: 'hero';
  showDiagnostics: boolean;
  showFilament: boolean;
  showOutputPaths: boolean;
  showScan: boolean;
};

export function SignalLensOpticalAssembly(
  props: SignalLensOpticalAssemblyProps,
): ReactElement;
```

- Visual Lab `SignalLensInstrument` remains the owner of internal caption, coordinate readings, public telemetry, and phase-to-prop mapping.
- Homepage callers can set `showDiagnostics={false}` and have no diagnostic nodes in rendered markup.

- [ ] **Step 1: Write failing assembly-isolation tests**

```tsx
const publicMarkup = renderToStaticMarkup(
  <SignalLensOpticalAssembly
    calibrated
    composition="hero"
    showDiagnostics={false}
    showFilament
    showOutputPaths
    showScan={false}
  />,
);

expect(publicMarkup).toContain('data-instrument-part="asymmetric-yoke"');
expect(publicMarkup.match(/data-optical-plate/g)).toHaveLength(4);
expect(publicMarkup).toContain('data-instrument-part="rectangular-slit"');
expect(publicMarkup).not.toMatch(/PLATE [A-D]|Y-18|X\+42|R\.04|0 \/ 0|SIGNAL SLIT|YOKE \/ 01/);
```

Retain existing assertions that the Visual Lab wrapper shows transient diagnostics during calibration and removes them in its stable phase.

- [ ] **Step 2: Run focused tests and verify red**

Run:

```bash
npm test -- tests/unit/signal-lens-optical-assembly.test.tsx tests/unit/signal-lens-instrument.test.tsx
```

Expected: FAIL because the content-neutral assembly export does not exist.

- [ ] **Step 3: Extract the minimum SVG assembly**

Move the yoke, plates, slit, filament, scan, grid, and output-path SVG groups into `SignalLensOpticalAssembly`. Keep all path data, material weights, focal planes, occlusion order, and CSS selectors unchanged. Render engineering labels only when `showDiagnostics` is true.

`SignalLensInstrument` maps its existing phases without changing its public API:

```ts
<SignalLensOpticalAssembly
  calibrated={phase === 'complete'}
  composition={composition}
  showDiagnostics={phase !== 'complete'}
  showFilament={hasFilament}
  showOutputPaths={hasCoordinates || hasSignalLensReachedPhase(phase, 'refract')}
  showScan={phase === 'scan'}
/>
```

- [ ] **Step 4: Run all Signal Lens unit tests**

Run:

```bash
npm test -- tests/unit/signal-lens-coordinate-geometry.test.tsx tests/unit/signal-lens-entrance.test.ts tests/unit/signal-lens-hero.test.tsx tests/unit/signal-lens-instrument.test.tsx tests/unit/signal-lens-optical-assembly.test.tsx tests/unit/signal-lens-research-coordinates.test.tsx tests/unit/signal-lens-route-boundary.test.ts
```

Expected: PASS with unchanged Visual Lab semantics and a diagnostics-free public assembly.

- [ ] **Step 5: Run the Visual Lab browser regression subset**

Run:

```bash
npm run test:e2e -- tests/e2e/signal-lens-visual-lab.spec.ts
```

Expected: all existing Visual Lab assertions pass; its 12-second timeline and internal route boundary are unchanged.

- [ ] **Step 6: Independent review and commit**

Reviewer compares before/after Visual Lab markup and screenshots, checks that no copy or route moved into the primitive, then approves:

```bash
git add src/features/signal-lens/SignalLensOpticalAssembly.tsx src/features/signal-lens/SignalLensInstrument.tsx src/features/signal-lens/SignalLensInstrument.module.css tests/unit/signal-lens-optical-assembly.test.tsx tests/unit/signal-lens-instrument.test.tsx
git commit -m "refactor: share signal lens optical assembly"
```

---

### Task 3: Formal Public Hero, Header, CTAs, and Short Timeline

**Execution model:** 5.6 Terra, high reasoning.

**Files:**
- Create: `src/features/homepage/HomepageHeader.tsx`
- Create: `src/features/homepage/HomepageHero.tsx`
- Create: `src/features/homepage/HomepageHero.module.css`
- Create: `src/features/homepage/homepageSignalLensEntrance.ts`
- Create: `tests/unit/homepage-header.test.tsx`
- Create: `tests/unit/homepage-hero.test.tsx`
- Create: `tests/unit/homepage-signal-lens-entrance.test.ts`

**Interfaces:**
- Consumes: `HomepageLocale`, `HomepageContent['navigation']`, `HomepageContent['hero']`, `SignalLensOpticalAssembly`, and shared coordinate geometry.
- Produces:

```ts
export type HomepageEntrancePhase =
  | 'capture'
  | 'refraction'
  | 'calibration'
  | 'observation'
  | 'complete';

export const homepageEntranceMilestones = [
  [0, 'capture'],
  [450, 'refraction'],
  [1100, 'calibration'],
  [1700, 'observation'],
  [2400, 'complete'],
] as const;

export function HomepageHeader(props: {
  locale: HomepageLocale;
  navigation: HomepageContent['navigation'];
}): ReactElement;

export function HomepageHero(props: {
  locale: HomepageLocale;
  content: HomepageContent['hero'];
}): ReactElement;
```

- [ ] **Step 1: Write failing timeline, copy, and navigation tests**

```ts
expect(getHomepageEntrancePhase(0)).toBe('capture');
expect(getHomepageEntrancePhase(449)).toBe('capture');
expect(getHomepageEntrancePhase(450)).toBe('refraction');
expect(getHomepageEntrancePhase(2400)).toBe('complete');
expect(getHomepageEntrancePhase(30_000)).toBe('complete');
```

```tsx
expect(heroMarkup).toContain('href="#method"');
expect(heroMarkup).toContain('href="#observer"');
expect(heroMarkup).not.toMatch(/ENTRY SIGNAL|Enter the Observatory|PUBLIC OBSERVATIONS/);
expect(headerMarkup).toContain('href="/en"');
expect(headerMarkup).toContain('href="/zh"');
expect(headerMarkup).not.toContain('/visual-lab/signal-lens');
```

- [ ] **Step 2: Run focused tests and verify red**

Run:

```bash
npm test -- tests/unit/homepage-header.test.tsx tests/unit/homepage-hero.test.tsx tests/unit/homepage-signal-lens-entrance.test.ts
```

Expected: FAIL because the public Header, Hero, and timeline modules do not exist.

- [ ] **Step 3: Implement semantic first paint**

Render all copy and both anchors on the server-visible first render. Use `SkipLinks` for `#main-content`. Use a native `<details>`/`<summary>` mobile menu with the same in-page navigation; do not use a decorative menu `div`, focus trap, or route to Observations.

The wordmark links to the current locale Homepage. Locale controls are normal `/en` and `/zh` anchors.

- [ ] **Step 4: Implement public-only enhancement**

`HomepageHero` is a client component only because it owns phase state and pointer depth. Map each public phase to explicit assembly props; `showDiagnostics` is always false. Under reduced motion, set `data-homepage-entrance="complete"` on first effect synchronization and suppress scan, pointer depth, and transitions.

Pointer feedback is desktop-only and limited to `6 px` plates and `10 px` near-layer movement. Copy and links never wait for effect execution.

- [ ] **Step 5: Run focused and shared tests**

Run:

```bash
npm test -- tests/unit/homepage-header.test.tsx tests/unit/homepage-hero.test.tsx tests/unit/homepage-signal-lens-entrance.test.ts tests/unit/signal-lens-instrument.test.tsx
```

Expected: PASS; public motion reaches complete at 2.4 seconds while Visual Lab behavior remains unchanged.

- [ ] **Step 6: Accessibility inspection**

Render both locales to static markup and verify:

- one `<h1>`;
- skip link is first focusable element;
- both CTA anchors exist before client effects;
- figure description is present once;
- decorative SVG meaning is not duplicated to screen readers;
- all menu and locale controls use native elements.

- [ ] **Step 7: Independent review and commit**

```bash
git add src/features/homepage/HomepageHeader.tsx src/features/homepage/HomepageHero.tsx src/features/homepage/HomepageHero.module.css src/features/homepage/homepageSignalLensEntrance.ts tests/unit/homepage-header.test.tsx tests/unit/homepage-hero.test.tsx tests/unit/homepage-signal-lens-entrance.test.ts
git commit -m "feat: add public signal lens hero"
```

---

### Task 4: Hero-to-Research-Coordinates Optical Continuity

**Execution model:** 5.6 Terra, high reasoning.

**Files:**
- Create: `src/features/homepage/HomepageOpticalHandoff.tsx`
- Create: `src/features/homepage/HomepageResearchCoordinates.tsx`
- Create: `src/features/homepage/HomepageResearchCoordinates.module.css`
- Create: `tests/unit/homepage-research-coordinates.test.tsx`

**Interfaces:**
- Consumes: `HomepageContent['proposition']`, `HomepageContent['coordinates']`, `signalLensOpticalContract`, `SignalLensHandoffPaths`, and `SignalLensMethodPaths`.
- Produces:

```ts
export function HomepageOpticalHandoff(): ReactElement;
export function HomepageResearchCoordinates(props: {
  proposition: HomepageContent['proposition'];
  coordinates: HomepageContent['coordinates'];
}): ReactElement;
```

- [ ] **Step 1: Write the failing continuity test**

```tsx
expect(markup).toContain('data-homepage-optical-handoff');
expect(markup.match(/data-signal-lens-handoff-path/g)).toHaveLength(12);
expect(markup).toContain('data-homepage-research-coordinates');
expect(markup.match(/data-homepage-coordinate=/g)).toHaveLength(4);
for (const id of ['presence', 'perception', 'expression', 'agency']) {
  expect(markup).toContain(`data-signal-lens-coordinate-id="${id}"`);
}
expect(markup).not.toContain('INTERNAL_PENDING_CONTENT_SENTINEL');
```

- [ ] **Step 2: Run the focused test and verify red**

Run:

```bash
npm test -- tests/unit/homepage-research-coordinates.test.tsx
```

Expected: FAIL because the public handoff and coordinate components do not exist.

- [ ] **Step 3: Implement shared geometry with public semantics**

Keep a `136 px` desktop optical band within the approved `120–150 px` range. Render desktop, medium, and mobile SVG contracts, but expose coordinate names and descriptions as an HTML list, not SVG text.

Desktop and medium outputs become four column origins. Mobile outputs converge on the existing right-side observation axis, then connect to four stacked rows.

- [ ] **Step 4: Apply public visual reduction**

Set public stable output opacity `8–12%` below the Visual Lab stable value and method-path opacity `10–15%` below its Visual Lab value. Do not edit Visual Lab CSS values. Keep the slit edge visible through the transition and remove any empty black buffer.

- [ ] **Step 5: Run focused and shared geometry tests**

Run:

```bash
npm test -- tests/unit/homepage-research-coordinates.test.tsx tests/unit/signal-lens-coordinate-geometry.test.tsx tests/unit/signal-lens-research-coordinates.test.tsx
```

Expected: PASS; both routes consume the same geometry IDs without sharing copy or state.

- [ ] **Step 6: Independent review and commit**

```bash
git add src/features/homepage/HomepageOpticalHandoff.tsx src/features/homepage/HomepageResearchCoordinates.tsx src/features/homepage/HomepageResearchCoordinates.module.css tests/unit/homepage-research-coordinates.test.tsx
git commit -m "feat: connect homepage research coordinates"
```

---

### Task 5: Build to Understand Method Section

**Execution model:** 5.3 Codex Spark; use 5.6 Terra if Spark is unavailable.

**Files:**
- Create: `src/features/homepage/HomepageMethod.tsx`
- Create: `src/features/homepage/HomepageMethod.module.css`
- Create: `tests/unit/homepage-method.test.tsx`

**Interfaces:**
- Consumes: `HomepageContent['method']`.
- Produces:

```ts
export function HomepageMethod(props: {
  content: HomepageContent['method'];
}): ReactElement;
```

- [ ] **Step 1: Write the failing semantic test**

```tsx
expect(markup).toContain('id="method"');
expect(markup).toContain('<ol');
expect(markup.match(/data-homepage-method-step=/g)).toHaveLength(4);
expect(markup).toContain('Build to Understand');
expect(markup).not.toMatch(/href="\\/observations|progress|completion/i);
```

- [ ] **Step 2: Run the focused test and verify red**

Run:

```bash
npm test -- tests/unit/homepage-method.test.tsx
```

Expected: FAIL because `HomepageMethod` does not exist.

- [ ] **Step 3: Implement the four-step section**

Use a labelled `<section id="method">` with one `<h2>` and an ordered list. Preserve exact bilingual step order. Do not add dates, completion percentages, experiment links, or icons requiring interpretation.

- [ ] **Step 4: Add responsive reading behavior**

Use four columns at 1024 px and above, two columns at tablet width, and one ordered column on mobile. Keep body type at least `16 px`, number and label contrast WCAG 2.2 AA, and DOM order identical across breakpoints.

- [ ] **Step 5: Run test, format, review, and commit**

```bash
npm test -- tests/unit/homepage-method.test.tsx
npm run format:check
git add src/features/homepage/HomepageMethod.tsx src/features/homepage/HomepageMethod.module.css tests/unit/homepage-method.test.tsx
git commit -m "feat: add build to understand method"
```

Expected: focused test and formatting pass.

---

### Task 6: Observation and Field Notes Zero States

**Execution model:** 5.3 Codex Spark; use 5.6 Terra if Spark is unavailable.

**Files:**
- Create: `src/features/homepage/PublicObservationsZeroState.tsx`
- Create: `src/features/homepage/FieldNotesZeroState.tsx`
- Create: `src/features/homepage/HomepageZeroStates.module.css`
- Create: `tests/unit/homepage-zero-states.test.tsx`

**Interfaces:**
- Consumes: `HomepageContent['observationsZero']`, `HomepageContent['fieldNotesZero']`, and `HomepagePublicState`.
- Produces:

```ts
export function PublicObservationsZeroState(props: {
  content: HomepageContent['observationsZero'];
  count: number;
}): ReactElement;

export function FieldNotesZeroState(props: {
  content: HomepageContent['fieldNotesZero'];
  count: number;
}): ReactElement;
```

- [ ] **Step 1: Write failing truth-boundary tests**

```tsx
expect(observationMarkup).toContain('id="status"');
expect(observationMarkup).toContain('No public observations yet');
expect(fieldNotesMarkup).toContain('id="field-notes"');
expect(fieldNotesMarkup).toContain('No field notes published yet');
expect(observationMarkup + fieldNotesMarkup).not.toMatch(/<article|\\/observations\\//);
expect(() =>
  renderToStaticMarkup(<PublicObservationsZeroState content={copy} count={1} />),
).toThrow(/requires a zero public Observation count/);
```

Add the equivalent nonzero guard for Field Notes. This deliberately stops a false zero state when the first public record is published; a nonzero Homepage design requires a separate approved task.

- [ ] **Step 2: Run the focused test and verify red**

Run:

```bash
npm test -- tests/unit/homepage-zero-states.test.tsx
```

Expected: FAIL because both zero-state components are missing.

- [ ] **Step 3: Implement exact approved copy**

Render the exact Owner-approved headings and bodies from `HomepageContent`. Observation status includes the numeric `0` as readable text. Neither section renders an empty card, inactive action, progress meter, release date, internal count, or internal name.

- [ ] **Step 4: Implement quiet ruled surfaces**

Use opaque reading surfaces or ruled blocks with no glass blur. Keep headings in normal reading typography; telemetry is limited to the public count label. Both sections remain complete under reduced motion.

- [ ] **Step 5: Verify boundaries and commit**

```bash
npm test -- tests/unit/homepage-zero-states.test.tsx tests/unit/homepage-content.test.ts tests/unit/public-content-boundary.test.ts
npm run validate:content
git add src/features/homepage/PublicObservationsZeroState.tsx src/features/homepage/FieldNotesZeroState.tsx src/features/homepage/HomepageZeroStates.module.css tests/unit/homepage-zero-states.test.tsx
git commit -m "feat: add truthful homepage zero states"
```

Expected: tests and Content Gate pass with no pending name in rendered markup.

---

### Task 7: About Observer, GitHub Contact, Footer, and Page Composition

**Execution model:** 5.3 Codex Spark; use 5.6 Terra if Spark is unavailable.

**Files:**
- Create: `src/features/homepage/AboutObserver.tsx`
- Create: `src/features/homepage/PublicContact.tsx`
- Create: `src/features/homepage/HomepageFooter.tsx`
- Create: `src/features/homepage/Homepage.tsx`
- Create: `src/features/homepage/Homepage.module.css`
- Create: `tests/unit/homepage-composition.test.tsx`

**Interfaces:**
- Consumes: `HomepageContent`, `HomepagePublicState`, and all completed Homepage section components.
- Produces:

```ts
export function AboutObserver(props: {
  content: HomepageContent['observer'];
}): ReactElement;

export function PublicContact(props: {
  content: HomepageContent['contact'];
}): ReactElement;

export function Homepage(props: {
  content: HomepageContent;
  publicState: HomepagePublicState;
}): ReactElement;
```

- [ ] **Step 1: Write the failing composition test**

Verify exact semantic order:

```ts
const order = [
  'data-homepage-hero',
  'data-homepage-research-coordinates',
  'id="method"',
  'id="status"',
  'id="field-notes"',
  'id="observer"',
  'id="contact"',
];
expect(order.map((marker) => markup.indexOf(marker))).toEqual(
  [...order.map((marker) => markup.indexOf(marker))].sort((a, b) => a - b),
);
expect(markup).toContain('href="https://github.com/yydshly"');
expect(markup).not.toMatch(/mailto:|<form|<input|<textarea|\\/visual-lab\\//);
```

- [ ] **Step 2: Run the focused test and verify red**

Run:

```bash
npm test -- tests/unit/homepage-composition.test.tsx
```

Expected: FAIL because the page composition and closing sections do not exist.

- [ ] **Step 3: Implement About and contact sections**

`AboutObserver` is typographic only and uses no generated portrait. `PublicContact` renders one normal external GitHub anchor with the exact approved URL; do not render an email label or form affordance.

- [ ] **Step 4: Compose the semantic page**

Render Header and Footer outside `<main id="main-content">`. Inside main, preserve the specification’s fixed section order. Pass only content slices required by each component and pass public counts only to zero-state components.

- [ ] **Step 5: Run focused tests and accessibility primitives**

```bash
npm test -- tests/unit/homepage-composition.test.tsx tests/unit/foundation-components.test.tsx tests/unit/homepage-header.test.tsx
```

Expected: PASS; one GitHub contact, no email/form, correct heading and focus order.

- [ ] **Step 6: Independent review and commit**

```bash
git add src/features/homepage/AboutObserver.tsx src/features/homepage/PublicContact.tsx src/features/homepage/HomepageFooter.tsx src/features/homepage/Homepage.tsx src/features/homepage/Homepage.module.css tests/unit/homepage-composition.test.tsx
git commit -m "feat: compose public homepage sections"
```

---

### Task 8: Locale Routes, Metadata, Canonicals, Compatibility Redirects, and Sitemap

**Execution model:** 5.6 Terra, high reasoning.

**Files:**
- Create: `src/features/homepage/metadata.ts`
- Modify: `app/[locale]/page.tsx`
- Modify: `app/[locale]/index/page.tsx`
- Modify: `app/[locale]/layout.tsx`
- Modify: `app/sitemap.ts`
- Modify: `tests/unit/route-shells.test.ts`
- Modify: `tests/unit/public-content-boundary.test.ts`
- Modify: `tests/unit/public-route-import-boundary.test.ts`
- Create: `tests/unit/homepage-metadata.test.ts`
- Modify: `tests/e2e/route-shells.spec.ts`

**Interfaces:**
- Consumes: `Homepage`, `getHomepageContent`, `getHomepagePublicState`, `isHomepageLocale`, and Next `Metadata`.
- Produces:

```ts
export function buildHomepageMetadata(locale: HomepageLocale): Metadata;
export function generateStaticParams(): { locale: HomepageLocale }[];
export function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata>;
```

- [ ] **Step 1: Write failing route and metadata tests**

```ts
expect(buildHomepageMetadata('en').alternates).toEqual({
  canonical: '/en',
  languages: { en: '/en', 'zh-CN': '/zh' },
});
expect(buildHomepageMetadata('zh').alternates).toEqual({
  canonical: '/zh',
  languages: { en: '/en', 'zh-CN': '/zh' },
});
expect(generateHomeStaticParams()).toEqual([{ locale: 'en' }, { locale: 'zh' }]);
expect(buildSitemapEntries().map(({ url }) => url)).toEqual(['/', '/en', '/zh']);
```

Update redirect tests so `/en/index` redirects to `/en` and `/zh/index` redirects to `/zh`. Keep `/` redirecting to `/en`.

- [ ] **Step 2: Run focused tests and verify red**

Run:

```bash
npm test -- tests/unit/homepage-metadata.test.ts tests/unit/route-shells.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts
```

Expected: FAIL because locale pages are empty shells, metadata helper is absent, and locale index routes do not redirect.

- [ ] **Step 3: Implement locale Homepage entries**

Validate locale with `isHomepageLocale`; unknown locales call `notFound()`. Render:

```tsx
<Homepage
  content={getHomepageContent(locale)}
  publicState={getHomepagePublicState()}
/>
```

Set `lang="en"` or `lang="zh-CN"` on the public page container because the shared root document remains static. Keep `data-route-shell="locale-home"` for regression compatibility.

- [ ] **Step 4: Implement metadata and localized relationships**

Return locale-specific title and description plus relative canonical and language-alternate paths. Do not add an unapproved domain or social image. Verify production output emits canonical and alternate links for both locales.

- [ ] **Step 5: Implement compatibility redirects**

`app/[locale]/index/page.tsx` validates the locale and calls `redirect(\`/${locale}\`)`. It contains no Homepage copy and remains absent from sitemap.

- [ ] **Step 6: Lock route and sitemap boundaries**

The sitemap continues to use public Observation access only. Assert:

- current URLs are exactly `/`, `/en`, `/zh`;
- `/en/index`, `/zh/index`, `/observations`, and `/visual-lab/signal-lens` are absent;
- a fixture ready, published Observation is included;
- pending, draft, and unlisted Observation URLs are excluded.

Public route import analysis must allow only `getPublicObservations` and `getPublicFieldNotes` from `src/content/access.ts`.

- [ ] **Step 7: Run unit and browser route tests**

```bash
npm test -- tests/unit/homepage-metadata.test.ts tests/unit/route-shells.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts
npm run test:e2e -- tests/e2e/route-shells.spec.ts
```

Expected: PASS for `/en`, `/zh`, root redirect, both compatibility redirects, canonical relationships, sitemap, and internal-route exclusion.

- [ ] **Step 8: Production build and commit**

```bash
npm run build
git add src/features/homepage/metadata.ts app/[locale]/page.tsx app/[locale]/index/page.tsx app/[locale]/layout.tsx app/sitemap.ts tests/unit/homepage-metadata.test.ts tests/unit/route-shells.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-route-import-boundary.test.ts tests/e2e/route-shells.spec.ts
git commit -m "feat: publish localized homepage routes"
```

Expected: static export contains `/en`, `/zh`, compatibility redirect files, and the untouched internal Visual Lab route.

---

### Task 9: Responsive Geometry and Reduced Motion

**Execution model:** 5.6 Terra for multi-file geometry; 5.3 Codex Spark may handle a single focused CSS correction when available.

**Files:**
- Modify: `src/features/homepage/Homepage.module.css`
- Modify: `src/features/homepage/HomepageHero.module.css`
- Modify: `src/features/homepage/HomepageResearchCoordinates.module.css`
- Modify: `src/features/homepage/HomepageMethod.module.css`
- Modify: `src/features/homepage/HomepageZeroStates.module.css`
- Create: `tests/e2e/homepage-responsive.spec.ts`

**Interfaces:**
- Consumes: stable `data-homepage-*` hooks, `data-signal-lens-coordinate-layout`, CTA anchors, and `data-homepage-entrance`.
- Produces: measured layout contracts for 1440 × 900, 1024 × 768, 390 × 844, 320 × 844, and reduced motion.

- [ ] **Step 1: Write failing browser geometry assertions**

At 1024 × 768:

```ts
expect(lensBox.x - headlineBox.right).toBeGreaterThanOrEqual(56);
```

At 390 × 844:

```ts
expect(axisX).toBeGreaterThanOrEqual(376);
expect(axisX).toBeLessThanOrEqual(380);
expect(axisX - actionRight).toBeGreaterThanOrEqual(24);
```

At 320 × 844:

```ts
expect(documentWidth).toBeLessThanOrEqual(320);
expect(action.height).toBeGreaterThanOrEqual(44);
expect(axisX - action.right).toBeGreaterThanOrEqual(24);
```

Under reduced motion, assert immediate complete state, readable copy, zero transform deltas after pointer movement, and identical CTA/axis separation.

- [ ] **Step 2: Run responsive tests and verify red**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage-responsive.spec.ts
```

Expected: FAIL until public CSS defines the approved compositions.

- [ ] **Step 3: Implement 1440 × 900 and 1024 × 768 composition**

Desktop uses copy `x=72`, width `520`; Lens begins at `x=732`; the optical handoff is `136 px`. Medium uses copy `x=48`, width `430`; narrow and shift the Lens right without reducing the three-line headline size, preserving the measured `56 px` corridor.

- [ ] **Step 4: Implement independent 390 × 844 composition**

Use Lens stage `x≈122–382`, copy `x=20`, stacked actions ending at `x=354`, and observation axis `x=378`. Hide all micro telemetry and hover behavior. Keep the Lens as the first subject and the headline as the second.

- [ ] **Step 5: Implement independent 320 px composition**

Use the dedicated portrait crop `x≈52–312`, content insets `20 px`, CTA right edge no farther than `x=284`, and axis `x≈310–312`. Do not reduce body text below `16 px`.

- [ ] **Step 6: Implement reduced-motion parity**

CSS media rules remove automatic transitions, scan, pointer depth, and any smooth scrolling. The complete assembly, four paths, copy, navigation, sections, and zero states render immediately.

- [ ] **Step 7: Run responsive and Visual Lab regression tests**

```bash
npm run test:e2e -- tests/e2e/homepage-responsive.spec.ts tests/e2e/signal-lens-visual-lab.spec.ts tests/e2e/signal-lens-mobile-axis-polish.spec.ts
```

Expected: Homepage geometry passes at all viewports and all Visual Lab layout contracts remain green.

- [ ] **Step 8: Independent review and commit**

```bash
git add src/features/homepage/Homepage.module.css src/features/homepage/HomepageHero.module.css src/features/homepage/HomepageResearchCoordinates.module.css src/features/homepage/HomepageMethod.module.css src/features/homepage/HomepageZeroStates.module.css tests/e2e/homepage-responsive.spec.ts
git commit -m "style: complete responsive homepage geometry"
```

---

### Task 10: Functional Browser Acceptance and Review Screenshots

**Execution model:** 5.3 Codex Spark for capture/test implementation when available; otherwise 5.6 Terra.

**Files:**
- Create: `tests/e2e/homepage.spec.ts`
- Create: `tests/e2e/homepage-review-artifacts.ts`
- Modify: `.gitignore` only if the existing `.superpowers` ignore rule does not cover the artifact directory

**Interfaces:**
- Consumes: deployed static pages, approved copy, public route metadata, semantic anchors, and stable data hooks.
- Produces: functional Playwright acceptance and ignored PNGs under `.superpowers/sdd/2026-07-26-living-observatory-homepage-implementation-plan/review-artifacts`.

- [ ] **Step 1: Write failing end-to-end acceptance**

Cover:

- `/en` and `/zh` render complete locale-specific copy;
- CTA activation reaches `#method` and `#observer`;
- root and locale-index redirects resolve correctly;
- mobile menu and locale links are keyboard operable;
- GitHub is the only public contact URL;
- no `mailto:`, form, internal route, pending name, project card, or project link exists;
- Visual Lab remains absent from public navigation;
- canonical and language-alternate links are present;
- content remains directly readable before 2.4 seconds and under reduced motion.

- [ ] **Step 2: Run functional acceptance and verify red**

Run:

```bash
npm run test:e2e -- tests/e2e/homepage.spec.ts
```

Expected: FAIL until all functional hooks, redirects, metadata, and interactions satisfy the contract.

- [ ] **Step 3: Apply only scoped functional corrections**

Correct missing semantic attributes, focus behavior, labels, or anchors in their owning component. Do not tune art direction in this task.

- [ ] **Step 4: Add deterministic screenshot capture**

Use Playwright clock control and capture:

1. 1440 × 900 English at 0 seconds
2. 1440 × 900 English at 2.4-second stable state
3. 1440 × 900 English after first scroll
4. 1440 × 900 Chinese stable state
5. 1024 × 768 stable Hero
6. 1024 × 768 first scroll
7. 390 × 844 stable Hero
8. 390 × 844 first scroll
9. 320 × 844 stable Hero
10. 1440 × 900 reduced-motion stable state
11. 390 × 844 reduced-motion stable state

Each test verifies the file is nonempty, ignored by Git, absent from `public/`, and absent from Asset Registry.

- [ ] **Step 5: Run complete browser suite**

```bash
npm run test:e2e
```

Expected: all Homepage, baseline route, Observation boundary, and Visual Lab tests pass.

- [ ] **Step 6: Inspect every screenshot**

Check the Lens silhouette, headline hierarchy, copy corridor, path continuity, zero-state rhythm, mobile CTA/axis separation, Chinese wrapping, and reduced-motion static composition. Record only scoped issues; no third Visual Lab review is opened.

- [ ] **Step 7: Independent review and commit**

```bash
git add tests/e2e/homepage.spec.ts tests/e2e/homepage-review-artifacts.ts .gitignore
git commit -m "test: add homepage browser acceptance"
```

If `.gitignore` required no change, omit it from `git add`. Review artifacts stay untracked and ignored.

---

### Task 11: Static Export Release Contract and Final Branch Gate

**Execution model:** 5.6 Terra, high reasoning.

**Files:**
- Create: `scripts/verify-homepage-export.mjs`
- Create: `tests/unit/homepage-export-verifier.test.mjs`
- Modify: `package.json`

**Interfaces:**
- Consumes: static `out/` files after `npm run build`.
- Produces:

```js
export function verifyHomepageExport({ outputDirectory }) {
  return { errors: string[] };
}
```

- Adds package command:

```json
"validate:homepage-export": "node scripts/verify-homepage-export.mjs"
```

- [ ] **Step 1: Write failing verifier fixture tests**

Create temporary export fixtures and assert the verifier rejects:

- missing `/en` or `/zh` output;
- missing approved GitHub URL;
- `mailto:` or `<form`;
- the fixture-only string `INTERNAL_PENDING_CONTENT_SENTINEL`;
- `ENTRY SIGNAL` or `Enter the Observatory` in public HTML;
- Visual Lab or locale-index URL in sitemap;
- missing `noindex` or `nofollow` in Visual Lab HTML.

Assert a minimal complete bilingual fixture returns no errors.

- [ ] **Step 2: Run verifier tests and verify red**

Run:

```bash
npm test -- tests/unit/homepage-export-verifier.test.mjs
```

Expected: FAIL because `scripts/verify-homepage-export.mjs` does not exist.

- [ ] **Step 3: Implement the deterministic export verifier**

Read only the generated files required for the assertions. Return all errors in one result and exit nonzero in CLI mode when any error exists. Do not access network services or mutate output.

- [ ] **Step 4: Run verifier unit tests and build verification**

```bash
npm test -- tests/unit/homepage-export-verifier.test.mjs
npm run build
npm run validate:homepage-export
```

Expected: tests pass, static export succeeds, and built-output validation exits 0.

- [ ] **Step 5: Run the complete quality gate**

```bash
npm run validate:content
npm run validate:assets
npm run lint
npm run format:check
npm test
npm run test:e2e
npm run build
npm run validate:homepage-export
git diff --check
git status --short
```

Expected:

- Content Gate and Asset Gate exit 0;
- ESLint and Prettier exit 0;
- all Vitest and Playwright tests pass;
- production build and static export verification exit 0;
- `git diff --check` has no output;
- only Task 11 files are pending before commit.

- [ ] **Step 6: Commit the release verifier**

```bash
git add scripts/verify-homepage-export.mjs tests/unit/homepage-export-verifier.test.mjs package.json
git commit -m "test: enforce homepage export boundary"
```

- [ ] **Step 7: Final code and scope review**

5.6 Terra reviews the complete branch diff from `aed0542b18c7a3b9216950797c4b8cb6b690ef26` through `HEAD` for:

- specification coverage;
- public/internal dependency isolation;
- static-export correctness;
- accessibility and reduced-motion parity;
- no new dependency or forbidden system;
- no Visual Lab behavior regression;
- exact GitHub-only contact.

Any finding receives one scoped fix commit and one scoped re-review.

- [ ] **Step 8: Final pure visual review**

5.6 Sol reviews all 11 Homepage screenshots only after code review passes. The decision set is:

1. Approved for public Homepage
2. Approved with minor polish
3. Requires one targeted Homepage revision
4. Requires Homepage visual redesign

This review cannot reopen the Signal Lens world view or request additional products, routes, project content, 3D, AI, CMS, or backend scope.

## Plan Self-Review

- Every approved Homepage section maps to an explicit component, content slice, test, and commit.
- Public data flow is named and narrow: ready/published Observations and safely published Field Notes become counts only.
- Exact English and Chinese Hero, method, zero-state, observer, and contact content enters through one typed file.
- `https://github.com/yydshly` is the only contact; email, forms, server actions, and contact services are explicitly rejected.
- Visual Lab owns internal copy, diagnostics, telemetry, language preview, and its 12-second timeline; Homepage owns formal copy and a separate 2.4-second timeline.
- Shared SVG primitives contain geometry and material only, so neither route can import the other route shell.
- Root redirect, both locale routes, both locale-index compatibility redirects, metadata, canonical paths, language alternates, and sitemap have explicit tests.
- Desktop, medium, standard mobile, compact mobile, and reduced-motion contracts have numeric browser assertions.
- Screenshot artifacts are internal, ignored, and never registered as public assets or evidence.
- Content Gate, Asset Gate, unit tests, boundary tests, metadata tests, Playwright, production build, static export verification, and `git diff --check` are all required.
- No Task adds 3D, WebGL, AI, CMS, live data, authentication, analytics, audio, external media, or backend behavior.
- Each implementation Task has a red test, minimal implementation, focused green verification, independent review, and independent commit.
