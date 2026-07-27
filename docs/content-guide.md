# Living Observatory content guide

## What can be published

Only an Observation with `readiness: "ready"` and `publicationStatus: "published"` can enter public repository queries. A publishable Observation must have a mission ID, unique slug, publication date, project status, reading time, bilingual project name/description/core question, and all seven bilingual sections:

1. Signal
2. Question
3. Hypothesis
4. Experiment
5. Experience
6. Discovery
7. Next Unknown

Every English and Simplified Chinese field must contain authored text. Do not use one language as a silent fallback for the other.

## Evidence and claim policy

A publishable Observation needs at least one public, rights-cleared, `real` hero asset and one public, rights-cleared, `real` evidence asset. Generated material is allowed only when labelled `generated`; it cannot be hero or product evidence. Assets must declare their source, license, publication state, truth classification, bilingual alt text, and exactly one safe local `/assets/…` path or HTTPS external URL. A spoken video also needs an available caption or transcript reference.

Each Discovery claim must use one or more of these labels:

- `verified-usage-data`
- `user-research-finding`
- `early-qualitative-signal`
- `creator-observation`
- `design-hypothesis`

Do not publish invented metrics, screenshots, findings, URLs, media, or technical claims. A link to an Observation or Field Note must resolve to published content before the Observation is publishable.

## Pending projects

Use a metadata-only pending record when public material is incomplete. It may contain only the approved mission ID, slug, project name, `readiness: "pending"`, `localizedNarrativeAvailable: false`, and the specific missing materials. It must not include sections, narrative, assets, links, metrics, or implied evidence. Pending records are intentionally excluded from public repository queries and do not fail the public-readiness gate.

## Field Notes

Field Notes are `research-record`, `reflection-article`, or `experiment-log` records. They require bilingual title, abstract, and body; date; publication state; related mission IDs; source URLs when used; and optional technical tags. Do not create a Field Note until its bilingual copy and claims are ready for review.

## Editorial check before publication

1. Add both locales and review them as a pair.
2. Register every referenced asset with source, truth, rights, and accessibility metadata.
3. Verify hero/evidence assets are real, licensed for public use, and published.
4. Verify every relation points to published content.
5. Run `npm run validate:content` and then `npm run build`.

Errors name the mission (or Field Note) and the field that needs correction. Treat a failing gate as an editorial stop, not as a reason to add placeholder content.
