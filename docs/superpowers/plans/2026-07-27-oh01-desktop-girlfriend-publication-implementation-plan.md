# OH-01 Desktop Girlfriend Publication Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Publish the first source-bound Living Observatory Observation, Desktop Girlfriend, and its related public Field Note without exposing private or pending material.

**Architecture:** Add one bilingual ready/published Observation, one related source-record Field Note, and one owner-cleared external README document asset to the existing registries. Reuse strict public queries to render public detail routes and state-aware Homepage content, while retaining the internal pending registry and Visual Lab route.

**Tech Stack:** Next.js static export, React 19, TypeScript, Zod, Vitest, Playwright, CSS Modules.

## Global Constraints

- Use only the public GitHub README at commit bf0de178d258357b1aa88d3151c4bb8ebc7bb797 as OH-01 evidence.
- Name the project Desktop Girlfriend; use the Owner-approved positioning “桌面女友项目，探索情感陪伴。”
- Distinguish the README’s V2/V3 stage statement from its module/configuration overview. Do not claim independent runtime verification.
- Do not publish private assets, screenshots, video, audio, user metrics, adoption, market results, safety outcomes, or commercial results.
- The one OH-01 asset is a real owner-cleared external document. Render it as a source record, not a simulated product image.
- Public queries require readiness ready and publicationStatus published.
- Keep /observations and /visual-lab/signal-lens noindexed and absent from public navigation and sitemap.
- Keep static export, current localization redirects, no Three.js, no WebGL, no CMS, no AI Guide, no real-time data, no email, and no form.
- Preserve the 1024px Hero/Lens corridor, 390px CTA/axis clearance, 320px no-overflow, 44px mobile targets, and complete reduced-motion content.

---

## File and interface map

| File | Responsibility |
| --- | --- |
| src/content/schema.ts | Give Field Notes a public slug. |
| src/content/validation.ts | Reject duplicate Field Note slugs. |
| src/content/examples.ts | Store OH-01, its Field Note, and the matching content asset reference. |
| src/assets/registry.ts | Register the owner-cleared commit-pinned README; remove only the OH-01 pending intake. |
| src/content/access.ts | Query published Field Notes by slug. |
| src/content/public-metadata.ts | Derive metadata only for public Observations and Field Notes. |
| src/features/homepage | Render public records when present and zero states when absent. |
| src/features/public-content | Render bilingual source-bound document pages. |
| app/observations/[slug]/page.tsx | Separate ready public Observation routing from the internal pending prototype. |
| app/field-notes/[slug]/page.tsx | Serve a published Field Note only. |
| app/sitemap.ts | Include published Observation and Field Note routes only. |

## Task 1: Add a Field Note public slug

**Files:**
- Modify: src/content/schema.ts
- Modify: src/content/validation.ts
- Modify: tests/unit/content-validation.test.ts
- Modify: tests/unit/public-content-boundary.test.ts

**Interfaces:**
- Consumes: FieldNote and ContentRegistry.
- Produces: FieldNote.slug matching a lowercase hyphenated slug, with duplicate errors scoped to the second note.

- [ ] **Step 1: Write failing schema and uniqueness tests**

~~~ts
expect(fieldNoteSchema.safeParse({ ...note, slug: 'desktop-girlfriend-source-record' }).success).toBe(true);
expect(validateContentRegistry({
  ...registry,
  fieldNotes: [note, { ...note, id: 'FN-02' }],
}).errors).toContain('FN-02 slug duplicates FN-01');
~~~

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/content-validation.test.ts tests/unit/public-content-boundary.test.ts

Expected: FAIL because Field Notes have no required slug and duplicate slugs are accepted.

- [ ] **Step 3: Implement the minimal schema and validation**

~~~ts
slug: z.string().trim().min(1).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
~~~

Maintain a fieldNoteSlugOwners map in validateContentRegistry; do not alter Observation slug validation.

- [ ] **Step 4: Verify the focused test passes**

Run: node node_modules/vitest/vitest.mjs run tests/unit/content-validation.test.ts tests/unit/public-content-boundary.test.ts

Expected: PASS.

- [ ] **Step 5: Commit**

~~~powershell
git add src/content/schema.ts src/content/validation.ts tests/unit/content-validation.test.ts tests/unit/public-content-boundary.test.ts
git commit -m "feat: validate public field note slugs"
~~~

## Task 2: Add source-pinned OH-01 content and its document asset

**Files:**
- Modify: src/content/examples.ts
- Modify: src/assets/registry.ts
- Modify: tests/unit/content-validation.test.ts
- Modify: tests/unit/asset-registry.test.ts
- Modify: tests/integration/asset-content-governance.test.ts

**Interfaces:**
- Consumes: Task 1 Field Note slug and existing content/asset schemas.
- Produces: OH-01 ready/published, FN-01-desktop-girlfriend-source-record published, and oh01-desktop-girlfriend-readme as their external document asset.

- [ ] **Step 1: Write failing record and asset tests**

~~~ts
expect(getPublicObservations().map((item) => item.slug)).toEqual(['desktop-girlfriend']);
expect(getPublicFieldNotes().map((item) => item.slug)).toEqual(['desktop-girlfriend-source-record']);
expect(createAssetRepository(assetRegistry).getPublishedAsset('oh01-desktop-girlfriend-readme'))
  .toMatchObject({ assetType: 'document', authenticityClassification: 'evidence' });
~~~

Assert the exact commit-pinned README URL, sourceType original, owner yydshly, public-use-cleared, published, bilingual document summary, and no OH-01 pending intake.

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/content-validation.test.ts tests/unit/asset-registry.test.ts tests/integration/asset-content-governance.test.ts

Expected: FAIL because OH-01 is pending and no registered document exists.

- [ ] **Step 3: Add the source-bounded records**

~~~ts
missionId: 'OH-01'
slug: 'desktop-girlfriend'
heroAssetId: 'oh01-desktop-girlfriend-readme'
evidenceAssetIds: ['oh01-desktop-girlfriend-readme']
relatedFieldNoteIds: ['FN-01-desktop-girlfriend-source-record']
fieldNote.slug: 'desktop-girlfriend-source-record'
externalUrl: 'https://github.com/yydshly/desktop-girlfriend/blob/bf0de178d258357b1aa88d3151c4bb8ebc7bb797/README.md'
~~~

Author all seven English/Chinese sections from the approved design. Use only creator-observation and design-hypothesis. Describe function data as repository-documented modules/configuration, never as independently observed behavior. Preserve OH-02 to OH-05 as metadata-only pending records.

- [ ] **Step 4: Verify gates and focused tests pass**

~~~powershell
npm run validate:content
npm run validate:assets
node node_modules/vitest/vitest.mjs run tests/unit/content-validation.test.ts tests/unit/asset-registry.test.ts tests/integration/asset-content-governance.test.ts
~~~

Expected: PASS with no generated asset, private path, unpinned branch URL, or pending OH-01 intake.

- [ ] **Step 5: Commit**

~~~powershell
git add src/content/examples.ts src/assets/registry.ts tests/unit/content-validation.test.ts tests/unit/asset-registry.test.ts tests/integration/asset-content-governance.test.ts
git commit -m "feat: publish source-bound desktop girlfriend record"
~~~

## Task 3: Query published Field Notes and metadata

**Files:**
- Modify: src/content/access.ts
- Modify: src/content/public-metadata.ts
- Modify: tests/unit/public-content-boundary.test.ts

**Interfaces:**
- Consumes: Task 1 FieldNote.slug and Task 2 records.
- Produces: getPublicFieldNoteBySlug(slug) and getPublicFieldNoteMetadata(slug).

- [ ] **Step 1: Write failing public-query tests**

~~~ts
expect(getPublicFieldNoteBySlug('desktop-girlfriend-source-record')?.id)
  .toBe('FN-01-desktop-girlfriend-source-record');
expect(getPublicFieldNoteBySlug('pending-source-record')).toBeUndefined();
expect(getPublicFieldNoteMetadata('desktop-girlfriend-source-record')).toEqual({
  title: 'Desktop Girlfriend: public source record',
  description: expect.any(String),
});
~~~

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/public-content-boundary.test.ts

Expected: FAIL because Field Notes cannot be addressed by public slug.

- [ ] **Step 3: Implement strict public helpers**

~~~ts
getPublicFieldNoteBySlug(slug: string): FieldNote | undefined {
  return publicFieldNotes.find((note) => note.slug === slug);
}
~~~

Metadata must call this public helper. Do not add a lookup that returns unpublished Field Notes.

- [ ] **Step 4: Verify the focused test passes**

Run: node node_modules/vitest/vitest.mjs run tests/unit/public-content-boundary.test.ts

Expected: PASS; pending and unpublished records remain absent.

- [ ] **Step 5: Commit**

~~~powershell
git add src/content/access.ts src/content/public-metadata.ts tests/unit/public-content-boundary.test.ts
git commit -m "feat: query published field notes by slug"
~~~

## Task 4: Make Homepage content sections state-aware

**Files:**
- Create: src/features/homepage/PublicObservationRecords.tsx
- Create: src/features/homepage/PublicFieldNoteRecords.tsx
- Modify: src/features/homepage/content.ts
- Modify: src/features/homepage/publicState.ts
- Modify: src/features/homepage/Homepage.tsx
- Modify: src/features/homepage/HomepageZeroStates.module.css
- Modify: tests/unit/homepage-zero-states.test.tsx
- Modify: tests/unit/homepage-composition.test.tsx

**Interfaces:**
- Consumes: Observation arrays, FieldNote arrays, and bilingual Homepage copy.
- Produces: HomepagePublicState with observation and fieldNote arrays; sections that fall back to approved zero copy only for empty arrays.

- [ ] **Step 1: Write failing nonzero-state tests**

~~~tsx
const markup = renderToStaticMarkup(
  <Homepage content={getHomepageContent('en')} publicState={{ observations: [observation], fieldNotes: [note] }} />,
);
expect(markup).toContain('OH-01');
expect(markup).toContain('Desktop Girlfriend');
expect(markup).toContain('href="/observations/desktop-girlfriend"');
expect(markup).toContain('href="/field-notes/desktop-girlfriend-source-record"');
expect(markup).not.toContain('No public observations yet');
~~~

Keep separate empty-array tests for approved English and Chinese zero-state text.

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/homepage-zero-states.test.tsx tests/unit/homepage-composition.test.tsx

Expected: FAIL because current components reject nonzero counts.

- [ ] **Step 3: Implement record sections**

~~~tsx
export function PublicObservationRecords({ observations, content }: Props) {
  return observations.length === 0
    ? <PublicObservationsZeroState content={content.observationsZero} count={0} />
    : <section id="status"><ol>{observations.map((record) => <li key={record.missionId}>...</li>)}</ol></section>;
}
~~~

A published entry exposes its ID, title, source-bound summary, and keyboard-focusable link. Do not render record counts, internal states, pending names, or links to Visual Lab or /observations.

- [ ] **Step 4: Verify the focused test passes**

Run: node node_modules/vitest/vitest.mjs run tests/unit/homepage-zero-states.test.tsx tests/unit/homepage-composition.test.tsx

Expected: PASS for empty and published public states in both locales.

- [ ] **Step 5: Commit**

~~~powershell
git add src/features/homepage tests/unit/homepage-zero-states.test.tsx tests/unit/homepage-composition.test.tsx
git commit -m "feat: render published homepage records"
~~~

## Task 5: Build accessible source-document pages

**Files:**
- Create: src/features/public-content/PublicObservationPage.tsx
- Create: src/features/public-content/PublicFieldNotePage.tsx
- Create: src/features/public-content/PublicContent.module.css
- Create: tests/unit/public-content-pages.test.tsx

**Interfaces:**
- Consumes: Task 2 Observation and FieldNote.
- Produces: PublicObservationPage({ observation }) and PublicFieldNotePage({ note }).

- [ ] **Step 1: Write failing source-document tests**

~~~tsx
const markup = renderToStaticMarkup(<PublicObservationPage observation={desktopGirlfriend} />);
expect(markup).toContain('data-route-shell="public-observation"');
expect(markup).toContain('Signal');
expect(markup).toContain('Next Unknown');
expect(markup).toContain('View source');
expect(markup).toContain('bf0de178d258357b1aa88d3151c4bb8ebc7bb797');
expect(markup).not.toMatch(/revenue|adoption|screenshot/i);
~~~

Require English and Chinese blocks with lang values en and zh-CN, plus a labelled external source link.

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/public-content-pages.test.tsx

Expected: FAIL because these pages do not exist.

- [ ] **Step 3: Implement static content surfaces**

~~~tsx
<article data-route-shell="public-observation">
  <header>...</header>
  <section aria-label="Source record">...</section>
  <section lang="en">...</section>
  <section lang="zh-CN">...</section>
</article>
~~~

Render the seven Observation sections in their fixed order. Represent the README with source metadata and its GitHub link. Do not render image, video, animated Lens, project-card wall, or fabricated demonstration.

- [ ] **Step 4: Verify the focused test passes**

Run: node node_modules/vitest/vitest.mjs run tests/unit/public-content-pages.test.tsx

Expected: PASS; both pages are readable without client-side state.

- [ ] **Step 5: Commit**

~~~powershell
git add src/features/public-content tests/unit/public-content-pages.test.tsx
git commit -m "feat: add source-bound public content pages"
~~~

## Task 6: Route public documents and preserve internal isolation

**Files:**
- Modify: app/observations/[slug]/page.tsx
- Create: app/field-notes/[slug]/page.tsx
- Modify: app/sitemap.ts
- Modify: tests/unit/observation-prototype-route.test.tsx
- Create: tests/unit/public-content-routes.test.tsx
- Modify: tests/unit/public-content-boundary.test.ts

**Interfaces:**
- Consumes: Task 3 public query/metadata helpers and Task 5 page components.
- Produces: indexable public Observation and Field Note routes; the existing companion-habitat route remains internal and noindexed.

- [ ] **Step 1: Write failing route and sitemap tests**

~~~ts
expect(generateStaticParams()).toContainEqual({ slug: 'desktop-girlfriend' });
expect(buildSitemapEntries().map(({ url }) => url)).toContain('/observations/desktop-girlfriend');
expect(buildSitemapEntries().map(({ url }) => url)).toContain('/field-notes/desktop-girlfriend-source-record');
expect(await generateMetadata({ params: Promise.resolve({ slug: 'companion-habitat' }) }))
  .toMatchObject({ robots: { index: false, follow: false } });
~~~

Assert public pages have canonical metadata and no noindex directive; unknown and pending public slugs call notFound.

- [ ] **Step 2: Verify the focused test fails**

Run: node node_modules/vitest/vitest.mjs run tests/unit/observation-prototype-route.test.tsx tests/unit/public-content-routes.test.tsx tests/unit/public-content-boundary.test.ts

Expected: FAIL because the Observation route is internal-only and no Field Note route exists.

- [ ] **Step 3: Branch routes exclusively through public access**

~~~ts
const observation = getPublicObservationBySlug(slug);
if (observation) return <PublicObservationPage observation={observation} />;
if (slug === 'companion-habitat') return <InternalPendingPrototype />;
notFound();
~~~

Use generateMetadata for public metadata and internal noindex metadata. Generate Field Note static params from getPublicFieldNotes. Extend the sitemap with published Field Note URLs only.

- [ ] **Step 4: Verify the focused test passes**

Run: node node_modules/vitest/vitest.mjs run tests/unit/observation-prototype-route.test.tsx tests/unit/public-content-routes.test.tsx tests/unit/public-content-boundary.test.ts

Expected: PASS; public and internal responses, metadata, and sitemap entries are distinct.

- [ ] **Step 5: Commit**

~~~powershell
git add app/observations/[slug]/page.tsx app/field-notes/[slug]/page.tsx app/sitemap.ts tests/unit
git commit -m "feat: route published observation records"
~~~

## Task 7: Cover browser, locale, motion, and privacy boundaries

**Files:**
- Modify: tests/e2e/homepage.spec.ts
- Modify: tests/e2e/route-shells.spec.ts
- Create: tests/e2e/public-content.spec.ts

**Interfaces:**
- Consumes: Tasks 4 through 6 routes and links.
- Produces: browser evidence for Homepage entries, public documents, keyboard access, noindex isolation, reduced motion, and mobile geometry.

- [ ] **Step 1: Write failing browser tests**

~~~ts
await page.goto('/en');
await expect(page.locator('a[href="/observations/desktop-girlfriend"]')).toBeVisible();
await expect(page.getByText('No public observations yet')).toHaveCount(0);
await page.goto('/observations/desktop-girlfriend');
await expect(page.locator('[data-route-shell="public-observation"]')).toBeVisible();
await expect(page.locator('a[href*="bf0de178d258357b1aa88d3151c4bb8ebc7bb797"]')).toBeVisible();
~~~

Assert /zh exposes Chinese record copy, source link is keyboard reachable, /observations and Visual Lab stay noindexed/unlinked publicly, 390px/320px have no overflow, and reduced-motion Home is complete at first paint.

- [ ] **Step 2: Verify browser tests fail**

Run: node node_modules/@playwright/test/cli.js test tests/e2e/homepage.spec.ts tests/e2e/route-shells.spec.ts tests/e2e/public-content.spec.ts --grep-invert "review artifacts"

Expected: FAIL because the current Homepage is a zero state and public document routes are absent.

- [ ] **Step 3: Correct only failures within Tasks 4 through 6**

Do not change Signal Lens geometry, animation timing, Visual Lab files, contact policy, or the approved source boundary.

- [ ] **Step 4: Verify browser tests pass**

Run: node node_modules/@playwright/test/cli.js test tests/e2e/homepage.spec.ts tests/e2e/route-shells.spec.ts tests/e2e/public-content.spec.ts --grep-invert "review artifacts"

Expected: PASS for both Homepage locales, public pages, keyboard path, metadata, motion, and isolation checks.

- [ ] **Step 5: Commit**

~~~powershell
git add tests/e2e
git commit -m "test: cover public desktop girlfriend release"
~~~

## Task 8: Run release gates and create ignored review captures

**Files:**
- Modify: tests/e2e/homepage-review-artifacts.ts
- Create: .superpowers/sdd/2026-07-27-oh01-desktop-girlfriend-publication/review-artifacts/ (ignored)

**Interfaces:**
- Consumes: all public routes and browser tests.
- Produces: internal captures for English Homepage record section, Chinese Homepage record section, desktop Observation, desktop Field Note, 390px Homepage, 320px Homepage, and 390px reduced motion.

- [ ] **Step 1: Write a failing artifact-path assertion**

~~~ts
expect(artifactPath).toContain('.superpowers/sdd/2026-07-27-oh01-desktop-girlfriend-publication/review-artifacts');
expect(artifactPath).not.toContain('/public/assets/');
~~~

- [ ] **Step 2: Verify the artifact test fails**

Run: node node_modules/@playwright/test/cli.js test tests/e2e/homepage.spec.ts --grep "review artifacts"

Expected: FAIL until the capture matrix includes published-record states and the approved ignored directory.

- [ ] **Step 3: Add deterministic captures without changing production behavior**

Keep capture outputs ignored. Do not create public media files.

- [ ] **Step 4: Run full release gates**

~~~powershell
npm run validate:content
npm run validate:assets
npm run lint
npm run format:check
npm test
node node_modules/@playwright/test/cli.js test
npm run build
npm run validate:homepage-export
git diff --check
~~~

Expected: every command exits 0; sitemap includes only published public record URLs and excludes internal registry and Visual Lab.

- [ ] **Step 5: Commit test-only source changes**

~~~powershell
git add tests/e2e/homepage-review-artifacts.ts
git commit -m "test: capture OH-01 public release states"
~~~

## Task 9: Whole-branch publication review

**Files:**
- Review: all changes since cf60ce66169c327281b89ca8abb8c2054e3caa75
- Review artifacts: .superpowers/sdd/2026-07-27-oh01-desktop-girlfriend-publication/review-artifacts/

**Interfaces:**
- Consumes: Task 8 gates and review captures.
- Produces: a release decision with no source, asset, routing, or pending-content leak.

- [ ] **Step 1: Perform an independent whole-branch review**

Check every public sentence against DG-C-01 through DG-C-06. Verify the pinned README is the only OH-01 project evidence and all public routes use ready/published queries.

- [ ] **Step 2: Verify final branch state**

~~~powershell
git diff --check
git status --short
git log --oneline cf60ce6..HEAD
~~~

Expected: no whitespace errors, no tracked unstaged changes, and commits limited to this plan.

- [ ] **Step 3: If review reports one concrete issue, run one scoped correction**

Write its failing test, make the smallest correction, rerun that test and every Task 8 gate, then commit a specific fix change.

- [ ] **Step 4: Record the release-review decision**

Do not merge, push, delete the worktree, or begin another Observation.

## Model allocation for execution

- Use GPT-5.6 Terra for Tasks 2, 4, 5, 6, 8, and 9 because they combine content boundaries, visual composition, routes, or release validation.
- Use GPT-5.3 Codex Spark for Tasks 1, 3, and focused test edits when available; otherwise use GPT-5.6 Terra.
- Use a fresh GPT-5.6 Terra reviewer after every task and for Task 9.
- Request a GPT-5.6 Sol visual review only after Task 9 passes, focused on source-document presentation and Homepage record rhythm.

## Plan self-review

- Specification coverage: Tasks 1–3 cover data, source, asset, relation, and access contracts; Tasks 4–6 cover Homepage, documents, routes, metadata, and sitemap; Tasks 7–9 cover responsive behavior, motion, captures, gates, and review.
- Type consistency: FieldNote.slug is introduced before content records, access helpers, public routes, and Homepage links use it.
- Scope: no task adds visual media, CMS, 3D, AI Guide, backend, user data, or private content.
- Ambiguity check: public URLs, source snapshot, identifiers, allowed claims, asset type, and internal boundaries are explicit.
