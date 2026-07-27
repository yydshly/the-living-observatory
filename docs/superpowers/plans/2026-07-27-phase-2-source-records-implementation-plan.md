# Phase 2 Source Records Implementation Plan

> For agentic workers: REQUIRED SUB-SKILL: use superpowers:subagent-driven-development or superpowers:executing-plans to execute this plan one task at a time. Every task follows red test, minimum implementation, focused verification, independent review, and commit.

Goal: Publish three bilingual, source-bound Observation records from Owner-approved public repositories. OH-03 Voice Chamber remains pending. Every public assertion stays inside the boundary of a commit-pinned README.

Architecture: The existing typed ContentRegistry, asset registry, public-content access layer, Observation page, Homepage record list, metadata, and sitemap remain the only publication path. Each new Observation is ready and published, with its pinned GitHub README registered as source-document hero/evidence. Research documents hold Evidence Maps, Claim Matrices, and bilingual narrative rationale; the registry holds approved public wording. No new route class, visual system, media, CMS, runtime feed, or source-project code is imported.

Tech stack: Next.js 16 App Router static export, React 19, TypeScript 5.9, Zod, CSS Modules/design tokens, Vitest, Playwright, ESLint, and Prettier.

## Authoritative Inputs

- docs/superpowers/specs/2026-07-27-phase-2-source-records-design.md
- docs/public-content-boundary.md
- docs/content-guide.md
- docs/asset-register.md
- src/content/schema.ts, src/content/validation.ts, src/content/access.ts, src/content/examples.ts
- src/assets/schema.ts, src/assets/validation.ts, src/assets/registry.ts
- Owner-approved source snapshots:

| Observation | Public title | Source boundary |
| --- | --- | --- |
| OH-02 Signal Scanner | AI Frontier Radar | yydshly/ai-frontier-radar at bcbcf66adbd6fbd17ce922498ded37af303de823 |
| OH-04 Emotion Cinema | Video Capability Lab | yydshly/share-get-video at edd3c22d777c32fd67c4028483297c31995e0a3b; supporting yydshly/chalk-news-video at c03f0fcf8c841b8806ce6b3b212b825469bdef3a |
| OH-05 Autonomous Core | MCP 2099 Agent Console | yydshly/mcp-2099-agent-console at 2c9a399513b00e5c250e8e363207af97538d4c6b |

## Non-negotiable Constraints

- Work only in phase-2-source-records. Do not alter main, phase-0-foundation, or the OH-01 branch/worktree.
- OH-03 stays pending and has no public slug, content record, asset, metadata entry, sitemap entry, Homepage record, or inferred voice capability.
- Every new public Observation has readiness: ready, publicationStatus: published, bilingual narrative sections, at least one published evidence asset, and public repository links pinned to the approved commit.
- The GitHub README at the pinned commit is the only new evidence asset. It is a document, real truth type, and evidence use; it is never runtime proof, performance result, or presentation visual.
- Do not add screenshots, video, audio, logos, generated media, third-party media, user counts, market claims, quality claims, adoption claims, or unverified implementation claims.
- OH-02 remains a local V1.0-beta first-usable-loop record: no public SaaS, global coverage, continuous monitoring, or universal-news claim.
- OH-04 distinguishes Real, Manual, Mock, and Reserved. Supporting source proves only its sample-pipeline boundary, not real-news fetching, LLM use, TTS, digital humans, multiple topics, or production quality.
- OH-05 remains a Local Mock adapter/frontend record: no live backend, runtime events, production platform, reliability, deployment, or customer-use implication.
- Homepage, public pages, sitemap, and metadata retain the existing getPublicObservations public query boundary.
- Do not modify Signal Lens, Visual Lab, Homepage brand copy, localization routing, public contact, or existing Field Notes.
- Do not add Three.js, WebGL, AI Guide, CMS, live data, analytics, a backend, accounts, or a new public route family.

## Stable Data Shape

Existing schemas remain authoritative; no schema expansion is expected.

    type SourceRecord = {
      missionId: 'OH-02' | 'OH-04' | 'OH-05';
      slug: 'ai-frontier-radar' | 'video-capability-lab' | 'mcp-2099-agent-console';
      observation: Observation;
      sourceAssetIds: readonly string[];
    };

    type CommitPinnedLink = {
      label: LocalizedText;
      url: string; // Exact yydshly README URL with repository commit SHA.
    };

Implementation may hold this as grouped constants in src/content/examples.ts. It must not create a second public access layer. New records use relatedFieldNoteIds: [] because this phase does not fabricate Field Notes.

## Files and Responsibilities

| File | Responsibility |
| --- | --- |
| docs/research/ai-frontier-radar-{evidence-map,claim-matrix,narrative-draft}.md | OH-02 source audit, claims, bilingual seven-section draft |
| docs/research/video-capability-lab-{evidence-map,claim-matrix,narrative-draft}.md | OH-04 two-source attribution, claims, bilingual seven-section draft |
| docs/research/mcp-2099-agent-console-{evidence-map,claim-matrix,narrative-draft}.md | OH-05 Local Mock/source audit, claims, bilingual seven-section draft |
| docs/research/phase-2-source-records-publication-candidates.md | Three gate decisions and explicit OH-03 exclusion |
| src/content/examples.ts | Source constants, ready/published records, and revised pending registry |
| src/assets/registry.ts | Four public README source-document entries and revised pending intakes |
| docs/asset-register.md | Matching human-readable asset register rows |
| tests/unit/phase-2-source-records.test.ts | Source SHA, document contract, and non-leak assertions |
| tests/unit/content-validation.test.ts | Record readiness and bilingual/schema validation |
| tests/unit/asset-registry.test.ts | Source document provenance/rights/publish validation |
| tests/unit/public-content-boundary.test.ts | Public list, OH-03 exclusion, sitemap expectations |
| tests/unit/public-content-pages.test.tsx | Source-bound page content and external-link coverage |
| tests/unit/homepage-zero-states.test.tsx | Observations list state and unchanged Field Notes zero state |
| tests/e2e/public-content.spec.ts | Locale, keyboard, responsive, no-leak, and reduced-motion public verification |

## Execution Model Assignment

| Work | Implementation | Independent review |
| --- | --- | --- |
| Evidence interpretation, bilingual narrative, multi-file publication integration, public boundary | 5.6 Terra, high reasoning | 5.6 Terra, high reasoning |
| Focused registry entry, unit test, or mechanical test correction | 5.3 Codex Spark; 5.6 Terra if unavailable | 5.6 Terra |
| Final technical review | — | 5.6 Terra, high reasoning |
| Final visual review of real public states | — | 5.6 Sol, high reasoning |

## Tasks

### Task 1 — Source Snapshot Contract

Execution model: 5.6 Terra, high reasoning.

Consumes: Approved Phase 2 source map and existing OH-01 research-document conventions.

Produces: Single-source constants and a test contract for exact three primary and one supporting README snapshots. No public registry state changes.

Files:
- Create: tests/unit/phase-2-source-records.test.ts
- Modify: src/content/examples.ts

TDD:
1. Add failing assertions for all four exact HTTPS, commit-pinned README URLs, their mission IDs, and an explicit prohibition on an OH-03 public source record.
2. Run focused test and confirm it fails before constants exist.
3. Add private typed source-record constants with repository, SHA, README URL, and Observation association only. They contain no narrative or new public record.
4. Re-run focused test and confirm green.
5. Run Content Gate and Asset Gate. All three candidates remain pending.
6. Independent reviewer confirms no source link targets a branch head, tag, or unpinned URL.

Commands:
    $pnpm = 'C:\Users\PUA\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd'
    & $pnpm run test -- tests/unit/phase-2-source-records.test.ts
    & $pnpm run validate:content
    & $pnpm run validate:assets
    git diff --check

Acceptance: Source contract names the three approved records and one OH-04 supporting source exactly once; OH-03 has no source constant or public data path.

Commit: test: define phase 2 source boundaries

### Task 2 — OH-02 AI Frontier Radar Evidence Package

Execution model: 5.6 Terra, high reasoning.

Consumes: OH-02 source constant and README at bcbcf66adbd6fbd17ce922498ded37af303de823.

Produces: Auditable source evidence, Claim Matrix, and bilingual seven-part public narrative draft. No public registry state changes.

Files:
- Create: docs/research/ai-frontier-radar-evidence-map.md
- Create: docs/research/ai-frontier-radar-claim-matrix.md
- Create: docs/research/ai-frontier-radar-narrative-draft.md
- Modify: tests/unit/phase-2-source-records.test.ts

TDD:
1. Add a failing document-contract test requiring mission ID, README URL/SHA, evidence IDs, all seven sections, both languages, and Confirmed/Partial/Hypothesis/Not verified labels.
2. Run focused test and confirm red.
3. Write Evidence Map: evidence ID, claim supported, exact README URL/path, evidence type, authenticity, and public availability.
4. Write Claim Matrix. Documented V1.0-beta/local/first-usable-loop workflow stages are source evidence only. Future daily-radar and voice directions remain Hypothesis or Not verified and do not enter public narrative.
5. Write seven bilingual draft sections with evidence references and claim type per section.
6. Re-run focused test and scan for prohibited phrases. Reviewer compares every substantive sentence to the pinned README.

Commands:
    & $pnpm run test -- tests/unit/phase-2-source-records.test.ts
    rg -n -i "global coverage|all AI news|public SaaS|real-time|user adoption|business value" docs/research/ai-frontier-radar-*.md
    git diff --check

Acceptance: OH-02 stays a local V1.0-beta workflow record, never a universal or publicly operated intelligence system.

Commit: docs: add AI Frontier Radar evidence package

### Task 3 — OH-04 Video Capability Lab Evidence Package

Execution model: 5.6 Terra, high reasoning.

Consumes: Both approved OH-04 source snapshots.

Produces: Two-source evidence package preserving primary/supporting attribution and bilingual seven-section narrative draft. No public registry state changes.

Files:
- Create: docs/research/video-capability-lab-evidence-map.md
- Create: docs/research/video-capability-lab-claim-matrix.md
- Create: docs/research/video-capability-lab-narrative-draft.md
- Modify: tests/unit/phase-2-source-records.test.ts

TDD:
1. Add failing test requiring both SHAs, explicit primary/supporting labels, Real/Manual/Mock/Reserved distinctions, seven bilingual sections, and excluded-capabilities list.
2. Run focused test and confirm red.
3. Write Evidence Map with a source identifier on every item; supporting-source evidence cannot substantiate an unqualified primary-source claim.
4. Write Claim Matrix. Primary source validates capability-research framing and documented route states; supporting source validates only repository-documented sample pipeline/output boundary.
5. Write bilingual narrative under public title Video Capability Lab; retain Emotion Cinema only as Observatory mapping.
6. Re-run test and negative-claim scan. Reviewer checks no statement calls it an AI MV product, describes every route as real, or upgrades excluded integrations.

Commands:
    & $pnpm run test -- tests/unit/phase-2-source-records.test.ts
    rg -n -i "music video|all eight|production quality|real news|digital human|multiple topics" docs/research/video-capability-lab-*.md
    git diff --check

Acceptance: Real/manual/mock/reserved distinctions and two-source attribution survive in both locales; no sample result becomes production proof.

Commit: docs: add Video Capability Lab evidence package

### Task 4 — OH-05 MCP 2099 Agent Console Evidence Package

Execution model: 5.6 Terra, high reasoning.

Consumes: OH-05 source constant and README at 2c9a399513b00e5c250e8e363207af97538d4c6b.

Produces: Auditable Local Mock/front-end evidence and bilingual seven-section narrative draft. No public registry state changes.

Files:
- Create: docs/research/mcp-2099-agent-console-evidence-map.md
- Create: docs/research/mcp-2099-agent-console-claim-matrix.md
- Create: docs/research/mcp-2099-agent-console-narrative-draft.md
- Modify: tests/unit/phase-2-source-records.test.ts

TDD:
1. Add failing assertions for source SHA, Local Mock adapter, future remote adapter distinction, seven bilingual sections, and prohibited live/production claims.
2. Run focused test and confirm red.
3. Write Evidence Map for documented React/WebGL console, shared contract, Local Mock adapter, and future remote adapter.
4. Write Claim Matrix. Local Mock is confirmed source documentation; future remote integration is Hypothesis or Not verified and cannot appear as present capability.
5. Write bilingual narrative. It may describe documented local demonstration flow, not a live backend, real runtime events, customer use, business deployment, or operational reliability.
6. Re-run test and negative-claim scan; complete independent evidence review.

Commands:
    & $pnpm run test -- tests/unit/phase-2-source-records.test.ts
    rg -n -i "live backend|production agent|runtime events|customer|operational reliability|deployed" docs/research/mcp-2099-agent-console-*.md
    git diff --check

Acceptance: OH-05 consistently distinguishes documented Local Mock behavior from future remote integration.

Commit: docs: add MCP 2099 evidence package

### Task 5 — Register Commit-Pinned README Evidence Assets

Execution model: 5.3 Codex Spark; use 5.6 Terra if unavailable.

Consumes: Source constants and three evidence packages.

Produces: Four validated public document assets and matching register rows. Pending asset intakes for OH-02/OH-04/OH-05 are replaced by registered README sources; OH-03 stays pending.

Files:
- Modify: src/assets/registry.ts
- Modify: docs/asset-register.md
- Modify: tests/unit/asset-registry.test.ts
- Modify: tests/unit/asset-reference-integrity.test.ts
- Modify: tests/integration/asset-content-governance.test.ts

TDD:
1. Add failing fixture tests for an HTTPS external README document with evidence authenticity, public-use-cleared license, accessibility description, published status, and matching Observation association.
2. Add negative tests rejecting missing SHA, missing rights/public-use decision, or mismatched association.
3. Run focused tests and confirm red.
4. Register exactly oh02-ai-frontier-radar-readme, oh04-video-capability-lab-readme, oh04-chalk-news-video-readme, and oh05-mcp-2099-agent-console-readme.
5. Describe each as commit-pinned public README source document, never runtime proof. Associate supporting OH-04 asset only with OH-04.
6. Remove only matching three pending asset intakes; retain OH-03 pending intake. Add matching rows to docs/asset-register.md.
7. Run focused suite, Content Gate, and Asset Gate. Reviewer verifies no visual file, generated asset, or false evidence classification entered registry.

Commands:
    & $pnpm run test -- tests/unit/asset-registry.test.ts tests/unit/asset-reference-integrity.test.ts tests/integration/asset-content-governance.test.ts
    & $pnpm run validate:assets
    & $pnpm run validate:content
    git diff --check

Acceptance: Exactly four real, published, public-use-cleared README evidence assets validate. No new media is created; OH-03 remains pending.

Commit: feat: register phase 2 source evidence

### Task 6 — Publish Three Typed Source-Bound Observations

Execution model: 5.6 Terra, high reasoning.

Consumes: Evidence packages, registered source assets, existing Observation schema, and source constants.

Produces: Three ready/published public Observations and a pending registry containing OH-03 only for approved mission spaces.

Files:
- Modify: src/content/examples.ts
- Modify: tests/unit/content-validation.test.ts
- Modify: tests/unit/public-content-boundary.test.ts
- Modify: tests/unit/public-content-pages.test.tsx
- Modify: tests/unit/phase-2-source-records.test.ts

TDD:
1. Add failing tests for public mission order OH-01, OH-02, OH-04, OH-05; routes for the three approved slugs; and OH-03 only in internal pending results.
2. Add failing assertions that records have bilingual name/description/core question/seven sections, registered README hero/evidence IDs, HTTPS commit-pinned source links, relatedFieldNoteIds: [], and source-specific negative boundaries.
3. Run focused tests and confirm red.
4. Implement exact records: OH-02 / ai-frontier-radar / AI Frontier Radar; OH-04 / video-capability-lab / Video Capability Lab; OH-05 / mcp-2099-agent-console / MCP 2099 Agent Console.
5. Set projectStatus active, readiness ready, publicationStatus published, publicationDate 2026-07-27, source-bound technical tags, and only source-appropriate discovery labels. Do not report verified usage or user-research findings.
6. Remove duplicate pending entries; retain OH-03 unchanged.
7. Run focused tests and both gates. Reviewer compares every public sentence to the reviewed narrative drafts.

Commands:
    & $pnpm run test -- tests/unit/content-validation.test.ts tests/unit/public-content-boundary.test.ts tests/unit/public-content-pages.test.tsx tests/unit/phase-2-source-records.test.ts
    & $pnpm run validate:content
    & $pnpm run validate:assets
    git diff --check

Acceptance: Three new public pages contain source-bounded bilingual facts; OH-03 is unavailable publicly; no Field Note is invented.

Commit: feat: publish phase 2 source records

### Task 7 — Verify Homepage, Detail Routes, Metadata, and Sitemap Boundary

Execution model: 5.6 Terra, high reasoning.

Consumes: Three published records and existing public route/page components.

Produces: Regression tests proving records use existing public routes only and internal-only entries remain invisible.

Files:
- Modify: tests/unit/public-content-routes.test.tsx
- Modify: tests/unit/public-content-boundary.test.ts
- Modify: tests/unit/homepage-zero-states.test.tsx
- Modify: tests/unit/homepage-metadata.test.ts
- Modify: tests/e2e/public-content.spec.ts
- Modify: tests/e2e/homepage.spec.ts
- Modify: tests/e2e/route-shells.spec.ts
- Modify: app/sitemap.ts only if a failing test proves a real omission; retain public-query design.

TDD:
1. Extend route/metadata tests to fail until new slugs resolve with public shell, canonical metadata, exact pinned source links, and approved titles.
2. Extend sitemap tests to expect three routes while excluding /observations, companion-habitat, voice-chamber, /visual-lab/signal-lens, and compatibility URLs.
3. Extend Homepage tests to expect record links on /en and /zh, removal of Observation zero state only, and continued Field Notes zero state.
4. Add e2e tests for keyboard source links, absent internal routes, absent Voice Chamber/pending names, 390/320 no overflow, and reduced-motion completeness.
5. Run focused tests and confirm red before modifying application code.
6. Change application code only if a test demonstrates a real failure; existing access functions, templates, metadata helper, and sitemap remain sole content path.
7. Run focused unit/browser tests, production build, and static export verifier.

Commands:
    & $pnpm run test -- tests/unit/public-content-routes.test.tsx tests/unit/public-content-boundary.test.ts tests/unit/homepage-zero-states.test.tsx tests/unit/homepage-metadata.test.ts
    & $pnpm run test:e2e -- tests/e2e/public-content.spec.ts tests/e2e/homepage.spec.ts tests/e2e/route-shells.spec.ts
    & $pnpm run build
    & $pnpm run validate:homepage-export
    git diff --check

Acceptance: Both Homepages and all three record pages are public through existing paths only. OH-03 and internal routes remain noindex, unlinked, and absent.

Commit: test: verify phase 2 public boundaries

### Task 8 — Publication Candidate Decision and Review Materials

Execution model: 5.6 Terra, high reasoning.

Consumes: Passing gates, final registries, browser routes, and source maps.

Produces: Transparent publication-candidate document and ignored browser review materials showing actual public states.

Files:
- Create: docs/research/phase-2-source-records-publication-candidates.md
- Modify: tests/unit/phase-2-source-records.test.ts
- Modify: tests/e2e/homepage-review-artifacts.ts only if its capture manifest requires new public-record state.

TDD:
1. Add failing contract assertion requiring three ready-for-publication decisions with IDs/slugs/source assets, OH-03 pending decision, and a no-media/no-metrics statement.
2. Run focused test and confirm red.
3. Create candidate document with gates: bilingual narrative, pinned source, evidence asset, public availability, asset governance, technical limits, and excluded claims. State source-record visibility is not runtime-completeness endorsement.
4. Generate actual static-build review images in this plan’s ignored SDD review-artifacts directory: /en desktop and 390 view, /zh desktop view, each new detail page desktop view, and a non-public OH-03 route check.
5. Re-run test, build, export verification, and public-content e2e test. Reviewer verifies captures contain no invented media or private content.

Commands:
    & $pnpm run test -- tests/unit/phase-2-source-records.test.ts
    & $pnpm run build
    & $pnpm run validate:homepage-export
    & $pnpm run test:e2e -- tests/e2e/public-content.spec.ts
    git diff --check

Acceptance: Reviewers can inspect real bilingual record/list states and source links. Review artifacts are ignored; OH-03 remains absent publicly.

Commit: docs: record phase 2 publication candidates

### Task 9 — Whole-Branch Release Verification and Independent Review

Execution model: 5.6 Terra, high reasoning. No production change unless independent review finds a verified blocking defect.

Consumes: Fully integrated Phase 2 branch, review materials, and task commits.

Produces: Quality-gate report and recommendation for Owner visual/release review. This task does not merge, push, delete, or clean any worktree.

Verification:
    $pnpm = 'C:\Users\PUA\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd'
    & $pnpm run validate:content
    & $pnpm run validate:assets
    & $pnpm run lint
    & $pnpm run format:check
    & $pnpm run test
    & $pnpm run build
    & $pnpm run validate:homepage-export
    & $pnpm run test:e2e
    git diff --check
    git status --short
    git ls-files | rg -n "(^|/)(review-artifacts|task-.*report|.*\.(png|webm))$"
    git log --oneline main..HEAD

Independent review:
1. Resolve every factual OH-02/OH-04/OH-05 statement to the named source snapshot.
2. Confirm Homepage/sitemap/detail routes use public access only; public modules do not import pending/internal data.
3. Confirm OH-03, Visual Lab, and internal registry are absent from navigation, sitemap, metadata, and static export links.
4. Confirm all four source documents are real/evidence/published/public-use-cleared; no visual media or prohibited dependency was added.
5. Confirm keyboard access, 320/390 no overflow, reduced motion, static export, and bilingual readability.
6. Confirm tracked worktree is clean and review artifacts are ignored.

Acceptance: Every command exits 0 and reviewer finds no boundary breach. One blocking issue triggers exactly one scoped red-test fix and re-review cycle; then all checks repeat.

Commit: No commit if no defect exists. A verified scoped fix receives its own conventional commit.

## Completion Criteria

- Public Observations are OH-01 plus three approved Phase 2 records, all ready and published.
- OH-03 remains a truthful pending internal entry; public queries, routes, metadata, sitemap, and Homepage cannot discover it.
- Every new record has bilingual seven-part narrative, claim rationale, exact source links, and valid README evidence assets.
- Homepage gains only its existing record-list state. No visual redesign, Field Note, internal label, or pending claim enters it.
- Content/asset/lint/format/unit/e2e/build/static-export/metadata/sitemap/accessibility/responsive/reduced-motion/leak-scan/diff checks pass.
- Branch is ready for Owner review and later release integration decision; never auto-merged, pushed, or cleaned.

## Plan Self-Check

- Covers every acceptance criterion in docs/superpowers/specs/2026-07-27-phase-2-source-records-design.md.
- Titles, IDs, slugs, source commits, and observation mappings match the approved source map.
- Does not create fake content, media, metrics, user claims, new infrastructure, or public OH-03 record.
- Preserves existing Content Gate, Asset Gate, Visual Lab isolation, static export, public contact, localization, accessibility, and responsive protections.
- Every task has concrete files, consumes/produces boundary, red/green verification, exact commands, acceptance criteria, independent review, and commit intent.
