# The Living Observatory Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a content-first, accessible personal AI Creator portfolio that can be publicly demonstrated in Phase 1, then selectively enhance it with richer observation behavior, 3D spatial presence, and an optional grounded AI guide.

**Architecture:** Build a static-first responsive website with semantic routes and structured bilingual content as the source of truth. The homepage, project pages, Field Notes, and Index View must function without canvas, WebGL, audio, or AI. Later spatial and AI features are isolated feature layers that consume the same content model and can be disabled without removing access to any project.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS Modules or a tokenized global CSS layer, MDX or typed local content files, Zod content validation, Vitest, Playwright, image optimization, a privacy-conscious analytics adapter. Phase 3 adds React Three Fiber, Three.js, and optimized GLB assets. Phase 4 adds a server-side AI provider adapter and retrieval over published local content only.

## Global Constraints

- Do not begin Phase 3 or Phase 4 until the Phase 1 acceptance criteria are met.
- Phase 1 is a complete public demonstration, not a technical prototype hidden behind future work.
- All content pages must have stable URLs and semantic HTML before enhancement layers load.
- Support English and Simplified Chinese with shared content IDs and no silent mixed-language fallback.
- Meet WCAG 2.2 AA: keyboard access, visible focus, 44 × 44 CSS px touch targets, captions/transcripts, and 200% zoom support.
- Audio is off by default. Video, sound, WebGL, and AI are never required to understand or navigate the portfolio.
- Treat the spatial layer as progressive enhancement; `/index` exposes the same content without spatial motion.
- Do not publish fabricated product metrics, user findings, or generated images as product evidence.
- Target production p75: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.
- No free-flight camera, scroll hijacking, auto-playing sound, mandatory onboarding, or mandatory login.
- Keep the initial content in versioned local files. Do not introduce a CMS before publishing frequency justifies it.

---

## Target File and Architecture Map

The repository is currently documentation-only. The implementation creates the following application boundary; exact file names should remain stable unless the selected framework requires a conventional equivalent.

| Area | Planned paths | Responsibility |
|---|---|---|
| App shell and routes | `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, `app/[locale]/observations/page.tsx`, `app/[locale]/observations/[slug]/page.tsx`, `app/[locale]/field-notes/page.tsx`, `app/[locale]/field-notes/[slug]/page.tsx`, `app/[locale]/observer/page.tsx`, `app/[locale]/index/page.tsx`, `app/not-found.tsx` | Route-level composition and metadata only; page logic stays in feature components. |
| Content contracts | `src/content/schema.ts`, `src/content/observations.ts`, `src/content/field-notes.ts`, `src/content/observer.ts`, `src/content/navigation.ts` | Typed source of truth for bilingual content, statuses, evidence labels, media references, and relationships. |
| Content access | `src/content/repository.ts`, `src/content/validation.ts` | Query content by locale, slug, relationship, and publication status; fail builds when required data is invalid. |
| Internationalization | `src/i18n/config.ts`, `src/i18n/routing.ts`, `src/i18n/messages.ts` | Locale routing, supported locale list, labels, and language-switch behavior. |
| Design foundations | `app/globals.css`, `src/styles/tokens.css`, `src/styles/motion.css`, `src/styles/utilities.css` | Color, type, spacing, layer, focus, reduced-motion, and responsive tokens. |
| Shared UI | `src/components/layout/*`, `src/components/ui/*`, `src/components/media/*` | Navigation, footer, buttons, focus utilities, status labels, image/video wrappers, and semantic fallbacks. |
| Observatory feature | `src/features/observatory/*` | Homepage hero, lightweight living core, 2D Observation Map, mission focus panel, and direct Index View entry. |
| Project feature | `src/features/project/*` | Seven-section project narrative, progress rail, evidence blocks, related-mission links, and evidence labels. |
| Editorial feature | `src/features/field-notes/*`, `src/features/observer/*` | Field Note list/detail and About Observer pages. |
| Cross-cutting services | `src/lib/accessibility.ts`, `src/lib/performance.ts`, `src/lib/analytics.ts`, `src/lib/feature-flags.ts` | Capability detection, event naming, local preferences, and enhancement gates. |
| Phase 3 spatial layer | `src/features/spatial/*`, `public/assets/3d/*`, `public/assets/fallbacks/*` | Optional WebGL scene, static fallback assets, quality tiers, and 3D asset registry. |
| Phase 4 guide | `src/features/guide/*`, `app/api/guide/route.ts`, `src/lib/guide/*` | Optional grounded AI guide, retrieval index, citations, rate limiting, and no-retention policy. |
| Assets | `public/assets/projects/*`, `public/assets/generated/*`, `public/assets/video/*`, `public/assets/audio/*` | Publicly served, optimized source assets organized by truth type and mission. |
| Tests | `tests/unit/*`, `tests/integration/*`, `tests/e2e/*`, `tests/fixtures/*` | Content validity, component behavior, route parity, keyboard navigation, accessibility, and critical first-visit flows. |
| Project governance | `README.md`, `docs/content-guide.md`, `docs/asset-register.md`, `docs/analytics.md`, `docs/release-checklist.md` | Onboarding, claim policy, asset provenance, event definitions, and release verification. |

### Core interface contracts

The implementation should establish these contracts in Phase 1 and keep later phases dependent on them:

| Contract | Producer | Consumers | Required behavior |
|---|---|---|---|
| `Observation` | `src/content/observations.ts` | Map, project pages, Index View, spatial scene, AI guide | Contains one complete seven-stage narrative, real evidence references, status, accent, and related content IDs. |
| `FieldNote` | `src/content/field-notes.ts` | Field Note pages, project related-content rail, AI guide | Contains type, date, locale content, related observation IDs, and sources. |
| `MediaAsset` | Content schema | Project media, map preview, spatial fallback | Labels media source as `real`, `generated`, `3d`, `video`, or `audio`; includes alt text and optional transcript/caption reference. |
| `EnhancementMode` | Capability service | Homepage, Map, spatial scene | Resolves to `standard`, `reduced-motion`, `low-performance`, or `static-fallback`; never removes semantic content. |
| `AnalyticsEvent` | Analytics adapter | All feature modules | Sends only approved event names and non-sensitive metadata. |

---

# Phase 0: Asset and Content Preparation

## 0.1 Goal

Create a validated, rights-aware content and asset foundation so Phase 1 can be built with real evidence instead of placeholders. Establish the application skeleton and project governance without spending effort on 3D or AI.

## 0.2 Scope

- Initialize the web application, quality tooling, route structure, and documentation.
- Create the bilingual content schema for observations, Field Notes, navigation, and About Observer.
- Convert the approved five-project narrative matrix into launch-ready content records.
- Collect and register real project media, generated atmospheric assets, videos, audio, and future 3D source files.
- Establish design tokens, content claim rules, asset provenance, and release checks.
- Produce a content-complete static preview of all routes before visual polish.

## 0.3 Non-goals

- No production 3D scene or GLB integration.
- No generative AI guide, retrieval index, chat interface, or personalization.
- No CMS, database, accounts, newsletter, or editor backend.
- No custom audio composition requirement; silence is valid until approved sound exists.
- No publishing of a mission that lacks required real evidence and seven narrative sections.

## 0.4 Technical Tasks

### Task 0.1: Establish the application and quality baseline

**Files**

- Create: framework configuration, TypeScript configuration, lint/format configuration, test configuration, `README.md`, `.gitignore`, `docs/release-checklist.md`
- Create: the empty route and source folders in the Target File and Architecture Map
- Modify: none

- [ ] Create a static-first App Router project with TypeScript and production build support.
- [ ] Add a single documented package manager and lockfile; do not mix package managers.
- [ ] Configure linting, formatting, unit tests, browser tests, and a production build command.
- [ ] Record the runtime version and package manager in `README.md` and the repository runtime file.
- [ ] Add a baseline route test that confirms `/en`, `/zh`, `/en/index`, and an unknown route resolve to expected document shells or the custom not-found state.
- [ ] Verify a clean install, lint, unit test run, browser test run, and production build before adding feature work.

**Acceptance criteria**

- A new engineer can install, run, test, and build the repository using only `README.md`.
- The production build has no warnings caused by missing route modules or unresolved imports.
- The custom not-found route can render without feature code.

### Task 0.2: Define the content schema and content-readiness gate

**Files**

- Create: `src/content/schema.ts`, `src/content/validation.ts`, `src/content/repository.ts`, `tests/unit/content-validation.test.ts`
- Create: `docs/content-guide.md`

- [ ] Define typed records for `Observation`, `FieldNote`, `MediaAsset`, `ObserverProfile`, navigation labels, evidence types, and controlled status values.
- [ ] Make the seven required observation sections mandatory: Signal, Question, Hypothesis, Experiment, Experience, Discovery, and Next Unknown.
- [ ] Require mission ID, slug, English and Chinese copy, project status, reading time, at least one real hero asset, one real evidence item, and a related observation or Field Note.
- [ ] Require generated assets to be explicitly marked `generated`; reject a generated asset marked as product evidence.
- [ ] Require meaningful images to include locale-independent alt text and videos with a caption or transcript reference when they contain spoken content.
- [ ] Write tests for rejected missing sections, invalid status values, duplicate slugs, invalid related IDs, unsupported media truth types, and missing Chinese content.
- [ ] Document the content claim policy: each discovery uses one of Verified usage data, User research finding, Early qualitative signal, Creator observation, or Design hypothesis.

**Acceptance criteria**

- The production build fails when any publishable observation misses a required field.
- A content editor can understand which claims are publishable without opening implementation files.
- All content validation errors name the mission and missing or invalid field.

### Task 0.3: Create launch-ready project records

**Files**

- Create: `src/content/observations.ts`, `src/content/field-notes.ts`, `src/content/observer.ts`, `src/content/navigation.ts`
- Create: `tests/unit/content-repository.test.ts`
- Modify: `docs/content-guide.md`

- [ ] Enter the five confirmed observation IDs: `OH-01` Companion Habitat, `OH-02` Signal Scanner, `OH-03` Voice Chamber, `OH-04` Emotion Cinema, and `OH-05` Autonomous Core.
- [ ] Use the approved Design Specification narrative matrix as the initial English copy source and produce matching Simplified Chinese copy with identical IDs and section coverage.
- [ ] Include the approved conceptual links: Companion Habitat ↔ Voice Chamber; Companion Habitat ↔ Autonomous Core; Signal Scanner ↔ Autonomous Core; Voice Chamber ↔ Emotion Cinema; Emotion Cinema ↔ Companion Habitat.
- [ ] Add at least three launch Field Notes, each linked to one or more observations and marked as Observation, Build Log, Question, or Reflection.
- [ ] Add the approved About Observer positioning, Build to Understand philosophy, capability groups, and confirmed contact channels.
- [ ] Write repository tests for lookup by locale, slug, related mission ID, and Field Note relationship.

**Acceptance criteria**

- Five observations and three Field Notes validate in both languages.
- Every observation links to a valid related mission and has an explicit claim-evidence label in Discovery.
- No public copy implies unverified user research or product adoption.

### Task 0.4: Build the asset intake and provenance register

**Files**

- Create: `public/assets/projects/{mission}/`, `public/assets/generated/`, `public/assets/video/`, `public/assets/audio/`, `public/assets/fallbacks/`, `public/assets/3d/`
- Create: `docs/asset-register.md`, `tests/unit/media-references.test.ts`
- Modify: all content records with final media references

- [ ] Create one asset folder per mission using the project slug.
- [ ] Register one real hero screenshot, three to five real flow screenshots, one system diagram, one failure-state artifact, and one 20–45 second primary demo per mission.
- [ ] Register each required generated asset from GEN-01 through GEN-07 with prompt source, intended page use, aspect ratio, source label, and fallback use.
- [ ] Register every video with poster image, duration, encoding derivative plan, and caption/transcript status.
- [ ] Register each 3D source asset and static fallback requirement without loading it into the app yet.
- [ ] Register portrait, workspace image, social preview image, and external profile icon source.
- [ ] Add validation that every content media reference resolves to a registered asset and that real product evidence is present before generated atmosphere on a project page.

**Acceptance criteria**

- Asset register has no unknown owner, use, source type, or fallback state.
- Every mission has the minimum real asset set or is marked unpublished.
- Content tests catch a broken media path before production build.

### Task 0.5: Establish the visual and accessibility foundation

**Files**

- Create: `src/styles/tokens.css`, `src/styles/motion.css`, `src/styles/utilities.css`, `src/components/ui/FocusRing.tsx`, `src/components/ui/SkipLinks.tsx`
- Modify: `app/globals.css`, `app/[locale]/layout.tsx`
- Test: `tests/integration/accessibility-baseline.test.ts`, `tests/e2e/keyboard-baseline.spec.ts`

- [ ] Encode the approved void, deep-field, text, instrument-line, and mission accent colors as named tokens.
- [ ] Define display, body, and telemetry typography roles without tying content to a specific font file until licensing is confirmed.
- [ ] Define spacing, z-index/layer, radius, shadow, and safe-area tokens.
- [ ] Define standard, reduced-motion, and static-fallback motion variables; reduced motion must remove camera travel, ambient drift, and pulse scaling.
- [ ] Add skip links, visible focus treatment, focus restoration rules, and minimum touch-target styles to the app shell.
- [ ] Test keyboard focus order, focus visibility, reduced-motion behavior, text contrast, and 200% zoom on the empty application shell.

**Acceptance criteria**

- The visual system supports all five mission accents without relying on color as the only state identifier.
- Keyboard users can bypass navigation and reach main content from the first tab stop.
- The application shell remains legible with motion disabled.

## 0.5 File / Architecture Impact

Phase 0 creates the project boundary, the source-of-truth content contracts, public asset structure, global design tokens, and the validation layer. No later feature may embed project copy or media paths directly in UI components; all such data must be resolved through `src/content/repository.ts`.

## 0.6 Acceptance Criteria

- The project builds with content validation enabled.
- Five bilingual observation records and three bilingual Field Notes exist and validate.
- Every observation has real evidence, an evidence-type label, and a related route.
- The asset register distinguishes real, generated, video, audio, and 3D assets.
- The shell meets baseline keyboard and reduced-motion checks.

## 0.7 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Real project evidence is incomplete | The site becomes visually speculative and loses credibility | Keep incomplete missions unpublished; use the direct content-readiness gate rather than filler assets. |
| Translation changes meaning | English and Chinese narratives drift | Review each project’s Question, Hypothesis, Discovery, and Next Unknown as paired editorial units. |
| Generated visuals resemble product screenshots | Visitors may confuse concept art with product proof | Enforce source labels and place real proof first on every project page. |
| Asset sizes grow without control | MVP performance fails before spatial work begins | Produce responsive derivatives and require posters before a media item enters content. |
| Premature stack complexity | Phase 1 is delayed by 3D or CMS infrastructure | Lock Phase 0 to local content files, semantic routes, and lightweight media only. |

---

# Phase 1: MVP Experience

## 1.1 Goal

Deliver a publicly demonstrable, content-complete Living Observatory. A visitor can understand the thesis in one viewport, select one of five observations, read complete project evidence, access Field Notes and About Observer, and use the site on mobile, keyboard-only, or reduced-motion settings.

## 1.2 Scope

- Semantic, localized routes for Homepage, Observation Map, five project pages, Field Notes, About Observer, Index View, and custom 404.
- Homepage with a lightweight Living Core and controlled entry transition.
- 2D/2.5D Observation Map with five missions, focus panels, direct mission links, and mission state.
- The full seven-section project template using real media.
- Field Notes, About Observer, direct Index View, and contact links.
- Feature detection for reduced motion and low-performance/static fallback.
- Privacy-conscious analytics and a pre-launch performance/accessibility review.

## 1.3 Non-goals

- No real-time 3D renderer, GLB loading, shader effects, free camera, or spatial audio.
- No personal AI guide, conversational UI, semantic search, user accounts, or stored visitor identity.
- No live AI industry feed or project telemetry.
- No CMS, visual page builder, editorial workflow backend, or automated translation service.
- No requirement for a video trailer or creator introduction video to launch.

## 1.4 Technical Tasks

### Task 1.1: Implement route composition, locale behavior, and metadata

**Files**

- Create: all route modules listed in the Target File and Architecture Map
- Create: `src/i18n/config.ts`, `src/i18n/routing.ts`, `src/i18n/messages.ts`, `src/components/layout/SiteShell.tsx`, `src/components/layout/GlobalNavigation.tsx`, `src/components/layout/Footer.tsx`
- Test: `tests/integration/routing.test.ts`, `tests/e2e/locale-routing.spec.ts`, `tests/e2e/not-found.spec.ts`

- [ ] Implement English and Chinese locale route resolution with explicit language switch links that preserve the current page when a translation exists.
- [ ] Render the persistent Observatory, Field Notes, Observer, Index, Sound, and Language controls after the homepage entry state.
- [ ] Render a direct Index link on the initial homepage state.
- [ ] Generate title, description, canonical, language-alternate, and social metadata from content records for each public route.
- [ ] Implement the approved custom 404 copy and actions.
- [ ] Test every public route in both locales, language switching from a project page, and unknown project/not-found behavior.

**Acceptance criteria**

- Every public route has a stable URL in both locales.
- Navigation works without JavaScript-dependent animation.
- Language switching never silently mixes English and Chinese within a page.

### Task 1.2: Implement the direct Index View first

**Files**

- Create: `src/features/index/ProjectIndex.tsx`, `src/features/index/ProjectIndexCard.tsx`, `src/features/index/IndexHero.tsx`
- Modify: `app/[locale]/index/page.tsx`
- Test: `tests/integration/index-view.test.ts`, `tests/e2e/index-view.spec.ts`

- [ ] Render the thesis, creator description, five project cards, Field Note preview list, About summary, and contact links from the content repository.
- [ ] Ensure each card exposes mission ID, project name, one-line question, status, reading time, real thumbnail, and a direct project link.
- [ ] Render generated atmosphere only as a supporting visual treatment; the real thumbnail remains the primary card media.
- [ ] Implement responsive one-column, two-column, and wider-grid layouts without dropping content.
- [ ] Test that all five observations are reachable by keyboard from Index View and that each card opens the correct localized project route.

**Acceptance criteria**

- Index View presents all publishable work without canvas, animation, audio, or WebGL.
- Every project is one click away from Index View.
- Index View provides content parity for visitors unable or unwilling to use the spatial experience.

### Task 1.3: Implement the homepage first-visit experience

**Files**

- Create: `src/features/observatory/HomeHero.tsx`, `src/features/observatory/LivingCore2D.tsx`, `src/features/observatory/EntryTransition.tsx`, `src/lib/feature-flags.ts`, `src/lib/performance.ts`
- Modify: `app/[locale]/page.tsx`
- Test: `tests/integration/home-hero.test.ts`, `tests/e2e/first-visit.spec.ts`, `tests/e2e/reduced-motion-home.spec.ts`

- [ ] Render station label, language control, sound-off control, direct Index link, thesis, creator role, primary Enter Observatory action, and secondary View Project Index action in the first viewport.
- [ ] Implement the approved timing sequence as non-blocking enhancement: central signal from first paint; thesis by 3.2 seconds; primary action by 5 seconds; no automatic navigation.
- [ ] Implement a lightweight Living Core using CSS and/or canvas with a static image fallback.
- [ ] Persist only language, sound preference, and enhancement preference locally; do not identify the visitor.
- [ ] Provide a 150 ms crossfade for reduced motion and a static core for low-performance mode.
- [ ] Restore focus to the Observation Map heading after the user enters the observatory.
- [ ] Test the 5-second comprehension copy, direct Index availability, keyboard activation, no-autoplay audio behavior, and reduced-motion state.

**Acceptance criteria**

- A visitor can activate either primary path immediately; no asset load blocks access.
- Homepage copy remains legible when the Living Core fails to load.
- Sound is off until a user explicitly enables it.

### Task 1.4: Implement the 2D Observation Map and mission focus model

**Files**

- Create: `src/features/observatory/ObservationMap.tsx`, `src/features/observatory/MissionNode.tsx`, `src/features/observatory/MissionFocusPanel.tsx`, `src/features/observatory/MissionConnections.tsx`, `src/features/observatory/MapFallbackList.tsx`, `src/lib/observatory-state.ts`
- Modify: `app/[locale]/observations/page.tsx`
- Test: `tests/unit/observatory-state.test.ts`, `tests/integration/observation-map.test.ts`, `tests/e2e/observation-map-keyboard.spec.ts`, `tests/e2e/observation-map-mobile.spec.ts`

- [ ] Render the central core and five stable mission positions from content data, using each mission’s label, number, geometry, motion token, and accent.
- [ ] Implement Dormant, Focused, Visited, and Active Observation display states. Store visited mission IDs locally and provide a reset control in site preferences.
- [ ] Render the required focus panel: mission ID, mission name, real project name, question, status, reading time, Open Observation action, and optional Preview Evidence action.
- [ ] Limit map movement to small pointer or touch-responsive shifts; do not implement a free camera or drag-to-rotate control.
- [ ] Implement desktop hover/focus and arrow-key cycling; implement mobile mission rail swipe and tap behavior.
- [ ] Expose a semantic list-based fallback with the same mission questions and actions for screen readers, reduced mode, and static fallback.
- [ ] Render conceptual connections only after focus and only for the approved mission relationships.
- [ ] Test all five mission links, arrow-key cycling, Escape-to-core behavior, focus restoration, mobile rail selection, local visited state, and fallback-list parity.

**Acceptance criteria**

- Every mission can be understood and opened without spatial pointer interaction.
- A user can reach every project from homepage or map in no more than two interactions after entry.
- Mission state never relies only on color or sound.

### Task 1.5: Implement the seven-stage project narrative

**Files**

- Create: `src/features/project/ProjectPage.tsx`, `src/features/project/ProjectHero.tsx`, `src/features/project/SectionProgressRail.tsx`, `src/features/project/SignalSection.tsx`, `src/features/project/QuestionSection.tsx`, `src/features/project/HypothesisSection.tsx`, `src/features/project/ExperimentSection.tsx`, `src/features/project/ExperienceSection.tsx`, `src/features/project/DiscoverySection.tsx`, `src/features/project/NextUnknownSection.tsx`, `src/features/project/RelatedObservation.tsx`, `src/features/project/EvidenceLabel.tsx`
- Modify: `app/[locale]/observations/[slug]/page.tsx`
- Test: `tests/integration/project-page.test.ts`, `tests/e2e/project-narrative.spec.ts`, `tests/e2e/project-media-fallback.spec.ts`

- [ ] Resolve project data only through the content repository and return not-found for unpublished or invalid slugs.
- [ ] Render real hero evidence before atmospheric generated imagery.
- [ ] Implement the exact section order: Signal, Question, Hypothesis, Experiment, Experience, Discovery, Next Unknown.
- [ ] Render question tensions, hypothesis principles and disconfirming signal, experiment capabilities and exclusions, experience steps and a failure state, discovery evidence labels, and next-experiment/related mission actions.
- [ ] Add a semantic progress rail that indicates current section without trapping scroll or hijacking navigation.
- [ ] Add captioned video and poster fallbacks; show concise interaction descriptions when video cannot load.
- [ ] Add Back to Map, related mission, related Field Note, Index, and contact paths.
- [ ] Test all seven headings on all five projects, evidence ordering, video fallback, content claim labels, related-route validity, and keyboard navigation through the page.

**Acceptance criteria**

- Each project proves what was built, not only the conceptual world around it.
- Every project ends with a specific Next Unknown and valid next action.
- Project pages remain readable and complete with animations disabled.

### Task 1.6: Implement Field Notes, About Observer, and contact paths

**Files**

- Create: `src/features/field-notes/FieldNoteList.tsx`, `src/features/field-notes/FieldNoteCard.tsx`, `src/features/field-notes/FieldNotePage.tsx`, `src/features/field-notes/FieldNoteFilters.tsx`, `src/features/observer/ObserverPage.tsx`, `src/features/observer/ContactChannels.tsx`
- Modify: `app/[locale]/field-notes/page.tsx`, `app/[locale]/field-notes/[slug]/page.tsx`, `app/[locale]/observer/page.tsx`
- Test: `tests/integration/field-notes.test.ts`, `tests/e2e/field-notes.spec.ts`, `tests/e2e/observer-contact.spec.ts`

- [ ] Render Field Notes in reverse chronological order with All, Observation, Build Log, Question, and Reflection filters.
- [ ] Render note ID, title, type, date, reading time, abstract, and linked missions on every card.
- [ ] Render note detail pages with related missions, sources, and a closing unresolved question where the content provides one.
- [ ] Render About Observer with real portrait/workspace proof, positioning statement, Build to Understand method, capability groups, timeline entries, and confirmed external links.
- [ ] Use normal semantic links for external contacts; do not create a contact form in MVP.
- [ ] Test filter states, deep links, source links, related mission links, and all contact links.

**Acceptance criteria**

- Field Notes make ongoing thinking visible without requiring a blog platform.
- About Observer makes the creator human and professionally legible.
- Contact remains quiet, direct, and fully functional.

### Task 1.7: Add media, analytics, and resilience behavior

**Files**

- Create: `src/components/media/ResponsiveImage.tsx`, `src/components/media/CaptionedVideo.tsx`, `src/components/media/MediaFallback.tsx`, `src/lib/analytics.ts`, `docs/analytics.md`
- Modify: feature modules that render media or report approved events
- Test: `tests/unit/analytics.test.ts`, `tests/integration/media.test.ts`, `tests/e2e/fallback-modes.spec.ts`

- [ ] Create responsive image and video wrappers that require alt text, captions/transcript references, posters, and declared source type.
- [ ] Load non-critical video only when it approaches the viewport or is explicitly opened.
- [ ] Implement static fallback behavior when canvas is unavailable, video fails, user prefers reduced motion, or a low-performance mode is selected.
- [ ] Implement the approved analytics event vocabulary only: homepage view, entry, index open, sound enable, language change, mission focus/preview/open, project section view, related mission open, Field Note open, Observer view, contact open, reduced mode use, and spatial fallback use.
- [ ] Exclude typed content, voice input, email addresses, inferred identity, emotion, and fine-grained pointer trails from analytics payloads.
- [ ] Test that media fallback preserves explanatory content and that event payloads reject unapproved event names or sensitive properties.

**Acceptance criteria**

- All meaningful video has a poster and captions or a transcript.
- The site remains usable when media enhancement fails.
- Analytics demonstrate the first-visit funnel without collecting private content.

### Task 1.8: Perform MVP quality, accessibility, and performance release review

**Files**

- Create: `docs/mvp-test-script.md`, `docs/mvp-release-report.md`
- Modify: `docs/release-checklist.md`
- Test: full unit, integration, browser, accessibility, production-build, and performance suites

- [ ] Test the five-second comprehension script with five representative external participants using the approved questions.
- [ ] Record whether each participant can state the thesis, locate a project, describe a project question/build/discovery, and distinguish the site from a game or generic AI art gallery.
- [ ] Run automated route, content, keyboard, reduced-motion, mobile, and fallback coverage.
- [ ] Run manual screen-reader checks for homepage, map fallback list, one project page, Field Notes, language switcher, and 404 page.
- [ ] Measure mobile and desktop performance against LCP, INP, and CLS targets; record real before/after asset changes when over budget.
- [ ] Resolve every critical accessibility, broken-route, missing-content, or navigation issue before marking MVP release-ready.

**Acceptance criteria**

- Four of five comprehension participants can state the thesis after five seconds and enter a project without instruction.
- All five projects are accessible on mobile, keyboard-only, screen-reader fallback, and reduced-motion modes.
- Production metrics meet the global performance targets or the release report documents a user-approved exception and remediation order.

## 1.5 File / Architecture Impact

Phase 1 completes all public page routes and establishes the permanent content-to-UI boundary. The observatory map is a 2D feature module, not a shared global dependency. Project pages, Index View, and the map all read the same Observation records. The `EnhancementMode` service decides presentation behavior, while route data and semantic HTML remain unchanged.

## 1.6 Acceptance Criteria

- Homepage, Map, Index, five project pages, Field Notes, About, and 404 are fully usable in both locales.
- A visitor can understand the site in one viewport and reach a project in at most two interactions after entry.
- Every project has real evidence, seven narrative sections, discovery claim labels, related content, and a Next Unknown.
- The direct Index View offers content parity with the map.
- The site meets accessibility and performance requirements without WebGL or audio.
- This phase can be deployed and shown as the first public version.

## 1.7 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Homepage becomes cinematic but unclear | Visitors miss the creator thesis | Keep thesis, creator role, both entry paths, and Index link in the initial viewport; test the five-second script. |
| Map interaction excludes mobile or keyboard users | Central navigation fails for part of the audience | Build Index View and semantic map list before visual map enhancement; test them as equal paths. |
| Five project pages become copy-heavy | Visitors abandon before Discovery | Use real evidence first, short section intros, progress rail, and focused media rather than expanding conceptual prose. |
| Video and images break performance | First impression degrades | Enforce posters, lazy loading, responsive derivatives, and route-level media loading. |
| Scope creeps toward V1/V2 | Public demonstration is delayed | Treat live 3D, audio, personalization, and AI guide work as blocked until Phase 1 release review passes. |

---

# Phase 2: Observation Expansion

## 2.1 Goal

Strengthen the MVP into a living editorial system: deepen real project evidence, make relationships between observations clearer, support steady Field Note publishing, and use measured visitor behavior to improve comprehension before investing in 3D.

## 2.2 Scope

- Expand each mission with richer real demos, process artifacts, failure states, and source-grounded Discovery evidence.
- Add map evidence previews and thoughtful visited-state behavior.
- Add editorial publishing workflow and content review checks while keeping content local and versioned.
- Add verified analytics review, qualitative iteration, social previews, and SEO hardening.
- Add incoming-signal content as a normal editorial surface, not a live AI feed.

## 2.3 Non-goals

- No WebGL scene, shaders, GLB asset runtime, or spatial audio.
- No user profile, authentication, cross-device visit history, or behavioral personalization.
- No automatic scraping, AI-generated publishing, or unreviewed live industry data.
- No database or CMS unless a clearly documented publishing pain makes local content insufficient.

## 2.4 Technical Tasks

### Task 2.1: Expand evidence density and editorial relationships

**Files**

- Modify: `src/content/observations.ts`, `src/content/field-notes.ts`, `docs/asset-register.md`
- Create: `src/features/project/EvidenceGallery.tsx`, `src/features/project/FailureState.tsx`, `src/features/project/SourceList.tsx`
- Test: `tests/integration/project-evidence.test.ts`, `tests/unit/content-claim-policy.test.ts`

- [ ] Add a minimum of three annotated evidence artifacts and one explicit failure or edge case to each project.
- [ ] Add sources or provenance to all Discovery claims that are not creator observations or hypotheses.
- [ ] Add contextual links from each project section to the most relevant Field Note where such a note exists.
- [ ] Render evidence galleries with source-type labels and non-modal keyboard navigation.
- [ ] Render failure-state material as a normal part of the case study, not a hidden appendix.
- [ ] Test that every evidence gallery item has valid media metadata, alt text, and a declared truth type.

**Acceptance criteria**

- Each project demonstrates product work, process, and at least one limitation.
- Visitors can distinguish evidence, interpretation, and hypothesis without reading legal-style disclaimers.

### Task 2.2: Add mission preview and local observation history

**Files**

- Create: `src/features/observatory/MissionPreview.tsx`, `src/features/observatory/ObservationHistory.tsx`
- Modify: `src/features/observatory/ObservationMap.tsx`, `src/lib/observatory-state.ts`
- Test: `tests/unit/observation-history.test.ts`, `tests/e2e/mission-preview.spec.ts`

- [ ] Add the optional Preview Evidence action to each mission focus panel using one real screenshot or a muted 6–10 second loop.
- [ ] Store only visited mission IDs, last opened mission, locale, sound preference, and enhancement preference in local browser storage.
- [ ] On return, show the approved “Resume Observation” or “Three observations remain unread” copy only when local state supports it.
- [ ] Add a visible preference action to reset local observation history.
- [ ] Ensure previews do not preload all project videos and do not hide the Open Observation action.
- [ ] Test return-state copy, reset action, storage failure fallback, preview keyboard behavior, and video poster fallback.

**Acceptance criteria**

- Returning behavior is transparent, local-only, and resettable.
- Previews improve project selection without delaying the map or replacing real project pages.

### Task 2.3: Establish the editorial publishing workflow

**Files**

- Create: `docs/publishing-workflow.md`, `docs/field-note-template.md`, `docs/observation-update-template.md`
- Modify: `src/content/validation.ts`, `docs/release-checklist.md`
- Test: `tests/unit/publish-readiness.test.ts`

- [ ] Define a Field Note authoring template with title, type, date, abstract, locale copy, related missions, sources, and unresolved question.
- [ ] Define an observation update template for status, changed evidence, date, claim label, and related note updates.
- [ ] Add a publish-readiness validation that blocks missing locale fields, invalid dates, broken related IDs, missing source information for verified claims, and unregistered media.
- [ ] Define review ownership: creator reviews factual claims and product evidence; design review checks visual consistency and accessibility; technical review checks build validation and performance.
- [ ] Document how to add a sixth observation without changing route architecture or map semantics.
- [ ] Test valid and invalid Field Note and observation update fixtures.

**Acceptance criteria**

- A new Field Note or observation update can be added through documented content edits and validated before release.
- Publishing does not require a CMS, a database migration, or a UI code change.

### Task 2.4: Add Incoming Signals and content discoverability

**Files**

- Create: `src/features/observatory/IncomingSignals.tsx`, `src/content/incoming-signals.ts`
- Modify: homepage and Field Notes route composition, metadata generation
- Test: `tests/integration/incoming-signals.test.ts`, `tests/e2e/discoverability.spec.ts`

- [ ] Add a curated Incoming Signals module containing creator-authored current experiments, each with date, status, one-sentence question, and link to a Field Note or observation.
- [ ] Limit the homepage module to three current signals and a clear Field Notes path.
- [ ] Add route-level structured metadata, social preview image selection, and sitemap coverage for public pages.
- [ ] Validate that Incoming Signals are authored content and do not claim real-time monitoring or automated industry coverage.
- [ ] Test links, empty state, locale parity, and metadata generation.

**Acceptance criteria**

- The site feels active without depending on unverified live data.
- Search and social surfaces accurately describe the creator and individual project pages.

### Task 2.5: Use evidence to iterate the MVP experience

**Files**

- Create: `docs/phase-2-insight-log.md`, `docs/phase-2-release-report.md`
- Modify: route copy, navigation labels, map focus copy, and media order only where evidence supports a change
- Test: affected unit, integration, browser, accessibility, and performance suites

- [ ] Review approved analytics funnel events and five qualitative sessions after the MVP has real visitors or reviewer access.
- [ ] Identify the first drop-off among homepage entry, map focus, project open, Discovery reach, or contact open.
- [ ] Select one comprehension or navigation hypothesis at a time and document the expected outcome before changing UI.
- [ ] Make only changes supported by the hypothesis, then rerun affected tests and update the insight log.
- [ ] Re-run the five-second and 30-second comprehension script after major homepage or map changes.

**Acceptance criteria**

- Product changes are traceable to observed comprehension or navigation friction.
- No Phase 2 change reduces Index View parity or accessibility coverage.

## 2.5 File / Architecture Impact

Phase 2 grows content volume and editorial reliability without creating a new rendering system. The map remains a 2D presentation over the same Observation contract. Local visit state is introduced behind `ObservationHistory` and remains optional, inspectable, and resettable. Incoming Signals is a content collection, not an operational data pipeline.

## 2.6 Acceptance Criteria

- Every mission has richer real evidence, a visible failure state, and clearly labeled discovery claims.
- Field Notes and observation updates follow a documented validation and publishing flow.
- Mission preview, visited state, and Resume Observation work without user accounts or cross-device identity.
- The site has a measured improvement plan grounded in actual comprehension and navigation evidence.

## 2.7 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Editorial volume creates inconsistent quality | The portfolio begins to feel like an uncurated feed | Use controlled note types, content validation, and a small homepage signal cap. |
| Local history feels intrusive | Returning visitors distrust the experience | Store only transparent local preferences and visited IDs; provide reset control and no account requirement. |
| Evidence galleries become heavy | Case-study pages slow down | Lazy-load galleries, keep a primary evidence item visible, and preserve responsive media budgets. |
| Analytics drives cosmetic optimization | The thesis becomes diluted for click-through | Pair funnel data with five-second comprehension sessions and preserve the design principles. |
| A CMS is introduced for convenience | Architecture grows before need is proven | Keep local typed content until repeated publishing work demonstrably requires a CMS. |

---

# Phase 3: 3D Spatial Enhancement

## 3.1 Goal

Add the signature spatial observatory experience—real-time Living Core, five mission objects, controlled transitions, and optional ambient sound—without changing the semantic content model or excluding lower-capability devices.

## 3.2 Scope

- Add a WebGL scene as an optional layer for the homepage and Observation Map.
- Render the Living Core and five optimized mission objects from the approved 3D asset registry.
- Add controlled camera transitions, mission-specific motion signatures, and quality tiers.
- Add user-enabled ambient sound and mission focus signatures.
- Preserve 2D Map, Index View, keyboard flow, touch flow, and static asset fallback.

## 3.3 Non-goals

- No free-flight camera, open-world exploration, multiplayer, physics simulation, or game mechanics.
- No 3D requirement on project-detail reading pages.
- No audio autoplay or audio-only information.
- No runtime asset authoring, procedural generation, or device fingerprinting.
- No implementation of an AI guide in this phase.

## 3.4 Technical Tasks

### Task 3.1: Build capability gates and quality tiers before scene rendering

**Files**

- Create: `src/features/spatial/capabilities.ts`, `src/features/spatial/quality-tier.ts`, `src/features/spatial/SpatialFallback.tsx`, `src/features/spatial/SpatialLoadingState.tsx`
- Modify: `src/lib/feature-flags.ts`, homepage and map feature composition
- Test: `tests/unit/spatial-capabilities.test.ts`, `tests/e2e/spatial-fallback.spec.ts`

- [ ] Detect WebGL availability, reduced-motion preference, save-data preference when available, user-selected low-performance mode, and sustained rendering degradation.
- [ ] Resolve one of four modes: `static-fallback`, `reduced-motion`, `standard`, or `high`.
- [ ] Default to a non-blocking fallback while scene capability is evaluated.
- [ ] Provide a visible user preference to switch to low-performance/static mode and persist only that preference locally.
- [ ] Render the existing 2D core/map or static fallback when any gate prevents spatial mode.
- [ ] Test all mode decisions with mocked capability combinations and browser-level fallback checks.

**Acceptance criteria**

- Lack of WebGL never causes a blank, error-only, or inaccessible observatory.
- Users can opt out of spatial rendering without losing map or project access.

### Task 3.2: Establish the optimized 3D asset pipeline

**Files**

- Create: `src/features/spatial/asset-registry.ts`, `src/features/spatial/model-loader.ts`, `docs/3d-asset-guide.md`
- Modify: `docs/asset-register.md`, `public/assets/3d/*`, `public/assets/fallbacks/*`
- Test: `tests/unit/spatial-asset-registry.test.ts`, `tests/integration/spatial-fallback-assets.test.ts`

- [ ] Register `3D-01` through `3D-07` with mission association, static fallback, bounding information, quality-tier variants, and preload priority.
- [ ] Require optimized GLB outputs and static transparent WebP fallback for every 3D object.
- [ ] Define separate high, medium, and low asset variants; the loader chooses only the resolved quality tier.
- [ ] Define source-asset validation: no baked text, correct mission identifier, expected fallback asset, and no missing accessibility description.
- [ ] Test registry resolution for every mission and every quality tier; test fallback selection when an asset fails to load.

**Acceptance criteria**

- 3D asset loading is lazy, mission-scoped, and recoverable.
- Every 3D object has an identifiable static alternative.

### Task 3.3: Implement the controlled spatial scene

**Files**

- Create: `src/features/spatial/ObservatoryScene.tsx`, `src/features/spatial/LivingCoreScene.tsx`, `src/features/spatial/MissionObject.tsx`, `src/features/spatial/MissionPath.tsx`, `src/features/spatial/CameraController.tsx`, `src/features/spatial/SceneBridge.tsx`
- Modify: `src/features/observatory/HomeHero.tsx`, `src/features/observatory/ObservationMap.tsx`
- Test: `tests/integration/scene-bridge.test.ts`, `tests/e2e/spatial-entry.spec.ts`, `tests/e2e/spatial-map-parity.spec.ts`

- [ ] Render the Living Core as the same conceptual object on homepage and map, preserving visual continuity through the entry transition.
- [ ] Render five mission objects using the approved visual signatures: nested memory points, scanning planes, resonant chamber, sequence frames, and converging decision paths.
- [ ] Restrict pointer response to small parallax and predefined camera paths. Do not expose free camera controls.
- [ ] Keep HTML mission focus panel and semantic list as the interaction owner; the 3D scene reflects focus state rather than replacing controls.
- [ ] Implement a 1.4–1.8 second standard entry transition and a 150 ms reduced-motion crossfade.
- [ ] Load map objects by route and priority; do not load all high-detail assets on initial homepage render.
- [ ] Test that focus, keyboard cycling, touch mission rail, direct links, and screen-reader content behave identically with spatial mode on and off.

**Acceptance criteria**

- The spatial layer enhances the approved story without becoming the only way to navigate.
- A user who turns off WebGL sees the same projects, labels, questions, and actions.
- Camera movement never delays route navigation or traps focus.

### Task 3.4: Implement optional audio as a separate service

**Files**

- Create: `src/features/spatial/audio/AudioManager.ts`, `src/features/spatial/audio/SoundControl.tsx`, `src/features/spatial/audio/sound-registry.ts`
- Modify: global navigation, homepage, and Observation Map composition
- Test: `tests/unit/audio-manager.test.ts`, `tests/e2e/audio-opt-in.spec.ts`

- [ ] Register `AUD-01` through `AUD-10` with mission association, duration, loop behavior, and reduced-mode behavior.
- [ ] Initialize audio only after an explicit user gesture on Sound control.
- [ ] Fade ambience in over 800 ms, fade it out on disable or document backgrounding, and keep all sound volumes conservative.
- [ ] Play a mission signature only on a focused mission when sound is enabled; prevent rapid repeated triggers during keyboard cycling.
- [ ] Preserve all mission information in labels and visuals when audio is unavailable.
- [ ] Test opt-in, opt-out, browser audio block behavior, page visibility fade, keyboard focus changes, and persisted sound preference.

**Acceptance criteria**

- Sound remains silent until an explicit opt-in.
- Disabling sound stops all playback immediately and persistently.
- No navigation or state information depends on hearing audio.

### Task 3.5: Validate performance, accessibility, and visual parity

**Files**

- Create: `docs/spatial-performance-report.md`, `docs/spatial-accessibility-review.md`
- Modify: `docs/release-checklist.md`, quality-tier configuration, asset variants as required
- Test: performance tests on agreed desktop and mid-range integrated-graphics targets; full regression suites

- [ ] Measure initial page, entry transition, map focus, and mission open behavior across high, standard, reduced-motion, and static-fallback modes.
- [ ] Verify the 1.8 second maximum entry transition and ensure content remains interactive before scene completion.
- [ ] Compare 2D and 3D states for mission labels, focus panel contents, paths to Index, and project-opening actions.
- [ ] Run keyboard, screen-reader fallback, touch, reduced-motion, low-performance, and browser-background audio checks.
- [ ] Reduce geometry, texture resolution, texture count, or effect complexity when metrics exceed the global budget; do not remove semantic content to improve FPS.

**Acceptance criteria**

- High-detail spatial mode meets agreed device performance without breaking global web-performance targets.
- Standard, reduced, and fallback modes remain visually coherent and functionally complete.
- No visual scene regression changes the previously validated MVP content flow.

## 3.5 File / Architecture Impact

Phase 3 adds a self-contained `src/features/spatial` layer that receives Observation data and UI focus state from existing modules. It does not own routes, content, navigation, or accessibility semantics. Asset registry and capability gates prevent 3D dependencies from leaking into Phase 1 components.

## 3.6 Acceptance Criteria

- Homepage and Map can render an optimized 3D observatory on supported devices.
- The existing 2D/static fallback remains first-class and functionally identical.
- Sound is explicit opt-in and supplemental only.
- Controlled camera motion follows the approved timeline without free navigation.
- Spatial performance and accessibility reviews are documented and pass release criteria.

## 3.7 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| 3D scene harms LCP or input latency | The signature experience weakens the first impression | Keep text/CTA route rendering independent; lazy-load scene assets and enforce quality tiers. |
| Device performance varies widely | Some visitors see a broken or noisy scene | Start from static fallback, detect capabilities, and offer a visible low-performance control. |
| 3D controls duplicate or conflict with HTML controls | Keyboard and touch flows become confusing | Make semantic UI the sole interaction owner; scene only mirrors state. |
| 3D art arrives late or changes shape | UI becomes coupled to unfinished assets | Use the asset registry and static fallbacks; do not bake asset dimensions into unrelated components. |
| Audio causes surprise or distraction | Visitors abandon or mistrust the site | Off by default, one explicit control, low volume, no information encoded only in sound. |

---

# Phase 4: AI Interactive Layer

## 4.1 Goal

Add an optional Observatory Guide that helps visitors navigate and understand only the creator’s published work, with transparent citations, explicit boundaries, privacy protection, and a complete non-AI fallback.

## 4.2 Scope

- Add an optional text-first AI guide available from Observatory, project, Field Note, and Observer pages.
- Answer questions using only published observations, Field Notes, and approved profile content.
- Cite every substantive answer to an exact project section or Field Note.
- Support suggestion prompts for navigation and cross-observation comparison.
- Add a creator-reviewed content indexing pipeline tied to publication status.
- Add privacy, rate-limit, failure, and safety boundaries.

## 4.3 Non-goals

- No general web search, autonomous browser use, email actions, project management actions, or agent tool execution.
- No voice input/output in the initial AI layer.
- No personal memory across sessions, identity resolution, or invisible profiling.
- No publishing workflow where the AI edits or creates public content without creator review.
- No AI feature that blocks navigation, replaces project pages, or presents uncited claims as fact.

## 4.4 Technical Tasks

### Task 4.1: Define guide policy, source boundaries, and answer contract

**Files**

- Create: `docs/ai-guide-policy.md`, `src/lib/guide/policy.ts`, `src/lib/guide/types.ts`, `tests/unit/guide-policy.test.ts`
- Modify: `docs/release-checklist.md`, privacy documentation

- [ ] Define approved guide source types: published Observation sections, published Field Notes, approved About Observer content, and approved contact links.
- [ ] Define prohibited answer classes: web facts not in the portfolio, hidden project information, invented metrics, private creator data, personal advice framed as professional guidance, and claims without a source.
- [ ] Define the answer shape: concise answer, source citations with route and section label, uncertainty statement when evidence is incomplete, and navigation action when relevant.
- [ ] Define an identity statement displayed at first use: the guide is a portfolio navigation and interpretation layer, not the creator and not a general AI assistant.
- [ ] Define data handling: do not retain conversation content by default; redact or reject personally sensitive input from logs; document provider data settings before launch.
- [ ] Test permitted, prohibited, unsupported, and ambiguity cases against the answer policy.

**Acceptance criteria**

- The guide’s scope is understandable before a visitor submits a question.
- Policy tests reject answers that cannot cite approved content.

### Task 4.2: Build the reviewed content index and retrieval layer

**Files**

- Create: `src/lib/guide/content-index.ts`, `src/lib/guide/retrieval.ts`, `src/lib/guide/citations.ts`, `src/lib/guide/index-validation.ts`
- Modify: `src/content/repository.ts`, publish-readiness validation, `tests/fixtures/*`
- Test: `tests/unit/guide-retrieval.test.ts`, `tests/unit/guide-citations.test.ts`, `tests/integration/guide-index.test.ts`

- [ ] Convert only publishable content records into source chunks labeled by route, locale, observation ID, narrative section, publication date, and evidence type.
- [ ] Exclude drafts, unpublished observations, private notes, asset prompts, and operational documentation from the guide index.
- [ ] Build deterministic retrieval tests for single-project questions, cross-project comparisons, missing-answer questions, locale-specific questions, and source freshness after content updates.
- [ ] Require every retrieved answer source to resolve to a current public route and section anchor.
- [ ] Fail the publishing pipeline when guide source records refer to unpublished or invalid content.

**Acceptance criteria**

- The guide cannot retrieve content that is not publicly visible.
- Every citation can be opened by the visitor and lands on the cited section.

### Task 4.3: Implement the server-side guide service and provider boundary

**Files**

- Create: `app/api/guide/route.ts`, `src/lib/guide/service.ts`, `src/lib/guide/provider.ts`, `src/lib/guide/rate-limit.ts`, `src/lib/guide/telemetry.ts`
- Test: `tests/integration/guide-api.test.ts`, `tests/integration/guide-rate-limit.test.ts`, `tests/integration/guide-failure.test.ts`

- [ ] Keep provider credentials server-side and isolate provider-specific request/response handling behind one adapter.
- [ ] Require retrieved sources before generation; when no source meets the threshold, return a clear “not covered by the published observatory” response with navigation alternatives.
- [ ] Enforce output length, rate limits, request-size limits, and safe error messages.
- [ ] Return citations as structured route and section metadata, not model-formatted free text alone.
- [ ] Log only operational metrics necessary for reliability and abuse prevention; exclude raw questions by default.
- [ ] Test source-less queries, provider timeout, malformed provider response, rate limit, unsupported locale, and citation validation failure.

**Acceptance criteria**

- Guide requests cannot expose credentials or bypass the approved content source boundary.
- A provider failure leaves normal site navigation intact and returns a concise recoverable state.

### Task 4.4: Implement the optional Guide user experience

**Files**

- Create: `src/features/guide/GuideLauncher.tsx`, `src/features/guide/GuidePanel.tsx`, `src/features/guide/GuidePromptSuggestions.tsx`, `src/features/guide/GuideAnswer.tsx`, `src/features/guide/GuideCitations.tsx`, `src/features/guide/GuideUnavailable.tsx`
- Modify: global navigation, Observation Map, project page, Field Note page, and About Observer page composition
- Test: `tests/integration/guide-ui.test.ts`, `tests/e2e/guide-flow.spec.ts`, `tests/e2e/guide-keyboard.spec.ts`

- [ ] Make the guide a clearly optional panel, never a blocking modal or homepage gate.
- [ ] Show the guide identity, data-use summary, and sample prompts before first question.
- [ ] Provide only portfolio-grounded suggestions, such as “Which experiments explore memory?”, “How do voice and companionship connect?”, and “Show me the next unknown across projects.”
- [ ] Render citations as direct links to project sections or Field Notes and make them keyboard accessible.
- [ ] Provide loading, no-answer, rate-limited, and provider-unavailable states with direct navigation alternatives.
- [ ] Preserve focus when opening and closing the panel and ensure the guide works at 200% zoom and mobile widths.
- [ ] Test that disabling or failing guide functionality leaves the page and all navigation fully usable.

**Acceptance criteria**

- Visitors understand the guide’s limited role and can ignore it entirely.
- Every substantive guide answer includes at least one valid citation or explicitly says the observatory does not cover the question.
- The guide improves orientation without duplicating the full project experience.

### Task 4.5: Validate guide accuracy, privacy, and launch readiness

**Files**

- Create: `docs/ai-guide-evaluation-set.md`, `docs/ai-guide-launch-report.md`
- Modify: `docs/ai-guide-policy.md`, privacy documentation, release checklist
- Test: policy, retrieval, integration, browser accessibility, security, and manual evaluation suites

- [ ] Create a creator-reviewed evaluation set covering all five missions, cross-project relationships, discovery claim labels, unsupported questions, and malicious prompt attempts.
- [ ] Score answers for citation validity, source faithfulness, uncertainty handling, bilingual accuracy, and refusal correctness.
- [ ] Review provider data retention, regional requirements, rate-limit behavior, error telemetry, and privacy statement before public enablement.
- [ ] Run keyboard, mobile, screen-reader, fallback, and provider-outage tests.
- [ ] Keep the guide feature flag disabled until the evaluation set passes the agreed threshold and creator signs off on answer tone.

**Acceptance criteria**

- The guide cites accurately, declines unsupported claims, and does not reveal unpublished content in the evaluation suite.
- Privacy behavior, failure behavior, and feature enablement are documented and reviewable.
- The non-AI portfolio experience remains the primary path.

## 4.5 File / Architecture Impact

Phase 4 introduces a server-side boundary and optional UI feature. It consumes only the validated public content repository; it does not become a new content source or route owner. Provider-specific code stays behind `src/lib/guide/provider.ts`, and the UI receives citations as structured data. Disabling the guide feature flag must remove only the launcher/panel, not affect any portfolio route.

## 4.6 Acceptance Criteria

- The guide is optional, text-first, transparent about scope, and grounded exclusively in published content.
- Every substantive answer has a direct citation or a clear unsupported-answer response.
- No chat content is retained by default and no personal profile is created.
- Provider failures, rate limits, and no-answer states preserve ordinary navigation.
- Policy, retrieval, privacy, accessibility, and adversarial tests pass before enabling the feature publicly.

## 4.7 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Hallucinated project claims | Damages creator credibility | Require retrieval before generation, structured citations, source validation, and no-answer behavior. |
| AI guide overshadows the portfolio | Visitors chat instead of understanding real work | Make guide optional, keep answers concise, and link back to evidence rather than summarizing everything. |
| Privacy or provider-retention ambiguity | User trust and compliance risk | Document provider settings, minimize logs, avoid default transcript retention, and publish clear data-use text. |
| Retrieval index includes drafts | Unpublished work leaks | Generate index only from publishable records and validate public route resolution at build time. |
| Feature cost or operational complexity grows | Personal portfolio becomes expensive to maintain | Use rate limits, a feature flag, concise answers, and a clear ability to disable the guide without affecting the site. |

---

## Cross-Phase Release Gates

| Gate | Required proof | Blocks |
|---|---|---|
| Content Gate | Five bilingual complete observations, real evidence, asset provenance, claim labels | Phase 1 public content work |
| MVP Gate | Route parity, five-second comprehension, accessibility, performance, fallback checks | Phase 2 and public MVP release |
| Editorial Gate | Publishing validation and evidence expansion flow | Ongoing observation and Field Note publication |
| Spatial Gate | MVP remains functional without WebGL; quality tiers and static fallback pass | Phase 3 public enablement |
| AI Gate | Grounded citations, policy evaluation, privacy review, outage behavior | Phase 4 public enablement |

## Recommended Delivery Sequence

1. Complete Phase 0 content and asset proof before visual complexity.
2. Build and release Phase 1 as the first public portfolio.
3. Observe real navigation and comprehension; use Phase 2 to improve evidence and editorial rhythm.
4. Add Phase 3 only when the 2D experience already proves the thesis.
5. Add Phase 4 only when enough published content exists for a cited guide to be more useful than a normal navigation path.

## Specification Coverage Review

| Design Specification area | Covered by |
|---|---|
| 0, 5, 30 second and 3 minute journey | Phase 1 Tasks 1.3, 1.4, 1.5, 1.8 |
| Homepage detailed visual/interaction timeline | Phase 1 Task 1.3; Phase 3 Task 3.3 for enhanced scene |
| Observation Map and five missions | Phase 1 Task 1.4; Phase 2 Task 2.2; Phase 3 Task 3.3 |
| Seven-stage project template | Phase 0 Tasks 0.2–0.3; Phase 1 Task 1.5; Phase 2 Task 2.1 |
| Field Notes and About Observer | Phase 0 Task 0.3; Phase 1 Task 1.6; Phase 2 Tasks 2.3–2.4 |
| Visual asset categories and truth rules | Phase 0 Task 0.4; Phase 3 Tasks 3.2 and 3.4 |
| Responsive, accessibility, failure behavior | Phase 0 Task 0.5; Phase 1 Tasks 1.4, 1.7, 1.8; Phase 3 Task 3.5; Phase 4 Task 4.4 |
| Analytics and qualitative evaluation | Phase 1 Tasks 1.7–1.8; Phase 2 Task 2.5 |
| MVP, V1 spatial, V2 AI recommendation | Phases 1, 3, and 4 respectively |
| Future publishing and Incoming Signals | Phase 2 Tasks 2.3–2.4 |

## Plan Self-Review

- **Spec coverage:** All design-spec sections are mapped above. Phase 1 includes the complete public experience; Phase 2 expands evidence and publishing; Phase 3 and Phase 4 remain optional enhancement layers.
- **Scope control:** The plan excludes CMS, accounts, live feeds, free camera, and general-purpose agents until a demonstrated need exists.
- **Dependency control:** 3D and AI consume validated public content but do not own routes or semantic content. The static Index View remains available throughout.
- **Verification:** Every phase includes content, route, fallback, accessibility, and release acceptance checks proportionate to its risk.
- **Repository constraint:** The current workspace has no Git repository. Create one before implementation begins so the task-sized changes in this plan can be reviewed and committed intentionally.
