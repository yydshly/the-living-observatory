# OH-01 Desktop Girlfriend Public Observation Design

**Status:** Owner-approved design for implementation planning
**Date:** 2026-07-27
**Observation:** `OH-01`
**Public slug:** `desktop-girlfriend`

## 1. Decision and scope

Publish the first Living Observatory record as a source-bound Observation named
**Desktop Girlfriend**. Its public positioning is: a desktop-girlfriend project
exploring emotional companionship. The Owner has approved publication and the
only cited project source is the public GitHub repository:

`https://github.com/yydshly/desktop-girlfriend`

This release does not publish private material, screenshots, videos, analytics,
customer outcomes, market validation, or capability claims that cannot be
traced to the approved source. It does not introduce a new visual direction,
CMS, backend, AI guide, 3D, or real-time data.

## 2. Source boundary

The implementation must pin all repository-derived claims to this reviewed
public source snapshot:

- Repository: `yydshly/desktop-girlfriend`
- Branch reviewed: `main`
- Commit: `bf0de178d258357b1aa88d3151c4bb8ebc7bb797`
- Source record: `README.md` at that commit
- Owner authorization date: 2026-07-27

The GitHub README is a real, owner-cleared **document** asset. It may be used
as the Observation's source card, hero evidence reference, and evidence
reference. It must render as a labelled source document, never as a fabricated
product image or a claim of runtime observation.

## 3. Public fact model

| ID | Public statement | Classification | Boundary |
| --- | --- | --- | --- |
| `DG-C-01` | The repository describes Desktop Girlfriend as a desktop AI companion prototype exploring personality, voice, gesture, multimodal interaction, and emotional companionship. | Confirmed source statement | Attribute the statement to repository documentation. |
| `DG-C-02` | The README records the project as “V2 frozen / preparing for V3”, with V1 and V2 desktop-shell and state-management work described. | Confirmed source statement | Do not call V3 complete. |
| `DG-C-03` | The README's function overview documents text dialogue, TTS, ASR, configurable memory, configurable proactive companionship, avatar-state feedback, and a status panel. | Confirmed source statement | State that these are repository-documented modules and configuration states, not independently observed production behavior. |
| `DG-C-04` | The README documents memory and proactive-companionship settings as off by default and manually configurable. | Confirmed source statement | Do not imply that they are enabled for every user. |
| `DG-C-05` | Explicit state, configuration, and consent boundaries are a useful design direction for companionship experiments. | Design hypothesis | Do not call this a user-research finding. |
| `DG-C-06` | User adoption, user outcomes, commercial results, safety outcomes, and independent runtime verification are not claimed. | Not claimed | Do not add metrics, testimonials, or causal outcomes. |

“Current state” and “function overview” are both retained. The public record
must make their roles clear: the first is the repository's stated project
phase; the second is the repository's documented module/configuration overview.
The Observation must not resolve the two into a stronger claim about what a
visitor has independently experienced.

## 4. Bilingual Observation content contract

Every field is authored in both English and Simplified Chinese. The Chinese
source is Owner-approved; the English copy is an explicit editorial rendering,
reviewed against the same source snapshot rather than silently falling back to
Chinese.

| Field | Public content rule | Claim class |
| --- | --- | --- |
| Project name | `Desktop Girlfriend` in both locales. | Confirmed |
| Project description | “A desktop-girlfriend project exploring emotional companionship.” / “桌面女友项目，探索情感陪伴。” | Owner-approved positioning |
| Core question | Frame a question about making companionship-oriented desktop intelligence legible through visible state and configuration; do not claim an answer. | Design hypothesis |
| Signal | Identify the project as a public desktop-companion prototype record, not a released consumer service. | Confirmed / owner-approved |
| Question | Ask what an emotional-companionship experiment needs to make its state, controls, and boundaries visible. | Design hypothesis |
| Hypothesis | State that explicit state and configuration may make the experiment easier to inspect. | Design hypothesis |
| Experiment | Describe only the README-documented architecture, current V2/V3 phase statement, and documented module/configuration overview. | Confirmed source statement |
| Experience | Explain that this public record exposes a code/documentation source boundary; it does not report user testing. | Confirmed boundary |
| Discovery | Preserve the distinction between a project-stage statement and a module/configuration overview. | Creator observation |
| Next Unknown | Ask for a reproducible, public account of how documented modules work together in a future release; do not predict a result. | Design hypothesis |

The Observation's discovery labels are limited to `creator-observation` and
`design-hypothesis`. It must not use `verified-usage-data`,
`user-research-finding`, or `early-qualitative-signal`.

## 5. Asset and evidence contract

Create one owner-cleared external document asset and one matching content asset
reference. Both point to the commit-pinned README URL and are associated only
with `OH-01`.

| Field | Required value |
| --- | --- |
| Asset ID | `oh01-desktop-girlfriend-readme` |
| Type | `document` |
| Authenticity | `evidence` / `real` |
| Source | `original`, owner `yydshly`, HTTPS commit-pinned GitHub URL |
| License/public use | `public-use-cleared`, based on Owner's 2026-07-27 authorization |
| Publication | `published` |
| Use | `evidence`; it is also the required real hero-source reference, displayed as a source document rather than image media |
| Accessibility | Bilingual document summary that names the repository, snapshot, and content boundary |

No generated material may be associated with OH-01 in this release. No media
asset is invented to make the Observation appear more visual.

## 6. Required related Field Note

Publish one bilingual `research-record` Field Note, related only to `OH-01`:

- ID: `FN-01-desktop-girlfriend-source-record`
- Public slug: `desktop-girlfriend-source-record`
- Purpose: record the reviewed repository snapshot, the Owner-approved public
  scope, the V2/V3 phase statement, and the separate function-overview
  boundary.
- Source: the same commit-pinned README URL.
- Exclusions: no user results, runtime verification, private assets, or claims
  beyond `DG-C-01` through `DG-C-04`.

This Field Note satisfies the existing related-published-content requirement.
It is a traceable source record, not marketing material and not a substitute
for future experiment logs.

## 7. Public experience and routing

### Homepage

When `getPublicObservations()` returns the published OH-01 record:

- Replace the Public Observations zero state with a single source-bound entry
  for `OH-01 · Desktop Girlfriend`.
- Replace the Field Notes zero state with the published source-record entry.
- Each entry must state its type and link only to its own published public
  destination.
- Do not show project counts, pending project names, internal review status, or
  links to `/visual-lab/signal-lens` or `/observations`.

When the public query is empty, retain the approved zero-state copy unchanged.

### Public detail routes

Create public detail routes only for records passing both predicates:

`readiness === 'ready'` and `publicationStatus === 'published'`.

- `/observations/desktop-girlfriend` is indexable, canonical, included in the
  sitemap, and renders the bilingual Observation detail.
- `/field-notes/desktop-girlfriend-source-record` is indexable, canonical,
  included in the sitemap, and renders the bilingual source record.
- `/observations` remains the internal registry and retains `noindex,nofollow`.
- Pending records, including the existing internal Companion Habitat prototype,
  remain internal and cannot be reached through public homepage navigation,
  metadata, sitemap, or public queries.

The existing internal companion-prototype route must not share a public
response or metadata with the new `desktop-girlfriend` public slug.

## 8. Visual and accessibility rules

- Reuse the approved Signal Lens visual language without adding a new hero
  illustration or simulated product screenshot.
- Present the README asset as an accessible source-document panel with a clear
  “View source” external link and the reviewed commit reference.
- Keep the Observation narrative readable without JavaScript or animation.
- Make every homepage and detail-page link keyboard reachable with visible
  focus.
- Ensure external GitHub links announce that they open an external source.
- Preserve 1440px, 1024px, 390px, 320px, and reduced-motion readability;
  public content must not alter the approved Signal Lens geometry rules.

## 9. Acceptance criteria

1. OH-01 validates as `ready` and `published` only with complete bilingual
   metadata, seven sections, one public Field Note relation, and the registered
   real document asset.
2. Asset validation accepts the commit-pinned GitHub README only when its
   association, owner, public-use clearance, source description, and bilingual
   document summary match the content reference.
3. Public homepage queries show exactly the ready/published OH-01 and its
   published Field Note; pending Observation names and capabilities remain
   absent.
4. The public Observation and Field Note routes are in sitemap and carry
   canonical/localized metadata; internal registry and Visual Lab routes remain
   excluded and `noindex,nofollow`.
5. The public copy distinguishes documented project state from documented
   module/configuration overview and makes no user, adoption, business, or
   independent-runtime claim.
6. `/en`, `/zh`, both detail routes, and their content cards retain keyboard,
   small-screen, no-JavaScript, and reduced-motion readability.

## 10. Out of scope

- New product screenshots, videos, audio, or generated visual assets.
- A claim that every documented module has been independently exercised in a
  release build.
- User research, adoption, revenue, market validation, or safety-performance
  claims.
- Changes to Signal Lens, Visual Lab isolation, the AI Guide, CMS, backend,
  Three.js, WebGL, or authentication.
