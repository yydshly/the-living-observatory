# Task 1.8 — OH-01 Internal Observation Prototype Report

## Scope and outcome

Implemented the internal-only static route `/observations/companion-habitat`.
It remains direct-access only, source-bounded, pending, non-indexable, and
without assets or public navigation. OH-01 readiness, public content records,
asset records, and public routes were not changed.

## TDD evidence

### RED before production code

The initial focused command using `npm` could not start because this shell has
no `npm` executable on `PATH`. I then ran the focused route test with the
available Node runtime before creating any production route or feature files:

```powershell
& 'C:\Users\PUA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe' '.\node_modules\vitest\vitest.mjs' run tests/unit/observation-prototype-route.test.tsx
```

Exact relevant output and result:

```text
FAIL  tests/unit/observation-prototype-route.test.tsx
Error: Cannot find module '../../app/observations/[slug]/page'
Test Files  1 failed (1)
Tests  no tests
Exit code: 1
```

This was the expected feature-missing route failure. The production route and
feature files were created only after that result.

TDD gap recorded honestly: the isolation test described an already-existing
public-content boundary, so it did not have a feature-missing RED state. The
initial E2E RED attempt was blocked before Playwright ran: `npm` was unavailable
and the `pnpm` fallback rejected four recently published lockfile entries under
its minimum-release-age policy. Its focused post-build browser test did run and
pass as recorded below.

## Changed files

- `app/observations/[slug]/page.tsx` — static internal route, noindex metadata,
  static params, and custom-404 branch.
- `src/features/observation-prototype/content.ts` — source-bounded seven-stage
  research copy and evidence-boundary data.
- `src/features/observation-prototype/ObservationHeader.tsx` — pending header
  and explicit hypothesis framing.
- `src/features/observation-prototype/PendingResearchStatus.tsx` — labelled
  pending status and authoritative missing-materials list.
- `src/features/observation-prototype/ObservationNarrative.tsx` — seven ordered
  `ResearchSection` renderings.
- `src/features/observation-prototype/EvidenceBoundary.tsx` — all four claim
  boundary categories.
- `src/features/observation-prototype/ObservationPrototype.module.css` —
  scoped token-based reading-surface layout.
- `tests/unit/observation-prototype-route.test.tsx` — direct route contract.
- `tests/unit/observation-prototype-isolation.test.tsx` — public-record and
  public-index isolation contract.
- `tests/e2e/observation-prototype.spec.ts` — direct-access and unknown-slug
  browser contract.

## Verification

All commands below used the available Node runtime at
`C:\Users\PUA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe`.

Focused unit tests:

```powershell
node .\node_modules\vitest\vitest.mjs run tests/unit/observation-prototype-route.test.tsx tests/unit/observation-prototype-isolation.test.tsx
```

Result: exit 0; 2 test files passed and 2 tests passed.

Focused E2E verification (after a local-only `next build`, served from `out`,
with a temporary uncommitted verification config that was removed afterward):

```powershell
node .\node_modules\@playwright\test\cli.js test tests/e2e/observation-prototype.spec.ts --config playwright.local-verification.config.ts --project chromium
```

Result: exit 0; 1 Chromium test passed. It verified a successful direct
prototype response and the pending-status aside, plus a 404 response for
`/observations/signal-scanner`.

Full unit suite:

```powershell
node .\node_modules\vitest\vitest.mjs run
```

Result: exit 0; 10 test files passed and 76 tests passed.

Content validation:

```powershell
node --import tsx -e "import { assertContentReadiness } from './src/content/validation'; import { contentRegistry } from './src/content/examples'; assertContentReadiness(contentRegistry);"
```

Result: exit 0.

Asset validation:

```powershell
node --import tsx -e "import { assertAssetGovernance } from './src/assets/validation'; import { assetRegistry, pendingAssetIntakes } from './src/assets/registry'; import { contentRegistry } from './src/content/examples'; assertAssetGovernance({ assets: assetRegistry, pendingIntakes: pendingAssetIntakes, assetReferences: contentRegistry.assets, observations: contentRegistry.observations });"
```

Result: exit 0.

Lint and format:

```powershell
node .\node_modules\eslint\bin\eslint.js .
node .\node_modules\prettier\bin\prettier.cjs --check .
```

Result: both exit 0; Prettier reported `All matched files use Prettier code style!`.

Static build:

```powershell
node .\node_modules\next\dist\bin\next build
```

Result: exit 0; Next.js generated the static
`/observations/companion-habitat` route successfully.

Diff hygiene:

```powershell
git diff --check f2054ac..HEAD
```

Result: exit 0 with no output.

## Requirement self-review

- **Route behavior:** only `companion-habitat` is returned by
  `generateStaticParams`; all other slugs call `notFound`; route metadata is
  `noindex, nofollow`; the main shell is
  `data-route-shell="internal-observation-prototype"` with
  `id="observation-content"`.
- **Header and pending state:** the page renders OH-01, text-visible `Pending —
  internal prototype`, the current pending title, the labelled research
  question, and an adjacent non-capability disclaimer. The labelled aside
  precedes the narrative and renders the existing OH-01 missing-materials list
  without completion claims.
- **Narrative and evidence:** exactly seven stages render in the mandated order,
  each retaining a claim type, evidence/boundary reference, concise English
  source-bounded copy, and owner-review boundary. The evidence section renders
  Confirmed, Partial, Hypothesis, and Not verified with their documented limits.
- **Isolation and no assets:** no public navigation, registry, readiness, or
  asset data changed. The route test rejects image/video/audio and external URL
  markup; the isolation test confirms no ready OH-01 record or OH-01 assets and
  no Index route link.
- **Accessibility and styling:** one h1, ordered h2/h3 headings, semantic
  sections and labelled aside, readable 68ch maximum width, text-visible status,
  normal document scrolling, existing token CSS only, and no task animation,
  image placeholder, canvas/WebGL, or font dependency.
- **Prohibitions:** no Home, Map, Field Notes, public lists, Three.js, AI Guide,
  analytics, media, generated visuals, assets, deployment, or hosting changes.

## Commits

Implementation commit: `89fcdfa903cb0517bb2c8e32718036cc21320a05`

## Review follow-up — E2E public-index isolation

Reviewer round 1 identified that the original E2E test did not explicitly open
`/en/index` and assert the absence of a link to
`/observations/companion-habitat`. The existing focused E2E test now opens the
public index, confirms its documented shell responds successfully, and asserts
`a[href="/observations/companion-habitat"]` has a count of zero.

Verification command (with the same temporary, local-only Playwright config
and static-server pattern described above):

```powershell
node .\node_modules\next\dist\bin\next build
node .\node_modules\@playwright\test\cli.js test tests/e2e/observation-prototype.spec.ts --config playwright.local-verification.config.ts --project chromium
```

Result: exit 0; the static build generated
`/observations/companion-habitat`, and the focused Chromium test passed (1 test
passed). The temporary verification config was removed after the run.

## Review follow-up — deferred TDD evidence gap

The reviewer confirms the historical TDD evidence gap: the isolation test had
no feature-missing RED state, and the pre-production E2E RED attempt was
environment-blocked. No retrospective RED run was fabricated. This remains a
deferred non-code process-evidence gap; the implementation and current
verification results are unchanged.
