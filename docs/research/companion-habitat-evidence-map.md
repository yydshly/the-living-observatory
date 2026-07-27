# Companion Habitat evidence map (internal, non-public)

- **Observation:** `OH-01`
- **Candidate source repository:** `F:\codex_project\3d_project`
- **Audit date:** 2026-07-25
- **Decision:** research evidence collected; not ready for public narrative or
  assets.

## Source-audit summary

This is a read-only audit of a user-owned candidate repository. At the time of
audit, the repository had a dirty working tree, including untracked local audit
materials. The current `HEAD` was `e7db98a` (`feat: add light-real asset audit
workflow`). No source inspected here records a public release, public-use asset
approval, audience or customer outcome, conversation system, long-term memory,
emotion model, proactive interaction, or user metric.

The inspected material establishes a narrow 3D character-asset prototype: a
local workflow for controlled character requests, immutable versions, Blender
three-view previews, explicit confirmation, VRM export, and Unity validation.
It also documents rejected visual experiments and incomplete asset-review work.
Those are implementation and process facts only; they are not evidence of a
shipping Desktop Girlfriend experience.

Local files in this audit are never public assets by themselves. None has a
documented public-use license plus disclosure approval in the Living Observatory
Asset Registry, so no entry below may be registered, linked, or published yet.

## Evidence map

| Evidence ID | Supported statement (narrow claim only)                                                                                                                                                                             | Source                                                                                                                                                                                             | Type                                        | Authenticity / status                                                                                                                                              | Public-ready                                                                                        |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| `CH-E-001`  | The repository documents a deterministic, local character-asset workflow using structured requests, registered assets, immutable versions, Blender previews, explicit approval, VRM export, and Unity validation.   | `F:\codex_project\3d_project\README.md`; `docs\ARCHITECTURE.md`                                                                                                                                    | README and architecture documentation       | Confirmed from tracked repository files; implementation process only.                                                                                              | No — no project-owner disclosure decision or portfolio asset review.                                |
| `CH-E-002`  | The Python package identifies itself as a deterministic Blender and Unity pipeline for desktop-companion VRM assets, requiring Python 3.11+ and listing FastAPI/Uvicorn dependencies.                               | `F:\codex_project\3d_project\pyproject.toml`                                                                                                                                                       | Project configuration                       | Confirmed from tracked configuration; does not prove a deployed service or user-facing companion behavior.                                                         | No — configuration is source evidence, not public media.                                            |
| `CH-E-003`  | The README and web documentation constrain the browser interface to loopback/local use and explicitly state that it does not implement cloud deployment, accounts, authentication, billing, or a hosted job queue.  | `F:\codex_project\3d_project\README.md`; `web\README.md`                                                                                                                                           | Product-boundary documentation              | Confirmed from tracked repository files.                                                                                                                           | No — documentation lacks publication approval.                                                      |
| `CH-E-004`  | Two local version records, `character/v006` and `character/v007`, are in `awaiting_confirmation`; their records show they are not approved deliveries.                                                              | `F:\codex_project\3d_project\runs\character\v006\version.json`; `runs\character\v007\version.json`                                                                                                 | Local version records                       | Partial — directly inspected local files, but ignored runtime material is not a release record and has no public authorization.                                    | No — local preview state only.                                                                      |
| `CH-E-005`  | One local record, `gentle-brunette-dress/v001`, has state `succeeded`, and its directory contains a VRM, validation files, and three preview files.                                                                 | `F:\codex_project\3d_project\runs\gentle-brunette-dress\v001\version.json` and directory inventory                                                                                                 | Local version record and artifact inventory | Partial — supports only the listed local file/state facts; it does not establish public release, visual quality, rights clearance, or a Companion Habitat product. | No — provenance and disclosure approval are missing.                                                |
| `CH-E-006`  | The local audit directories contain two named self-authored preview sets, each with a Blend file and three non-empty 512×512 PNG previews. The V002 review is `rejected-for-revision`.                              | `F:\codex_project\3d_project\runtime\audit\self-authored-companion-01-v001\`; `runtime\audit\self-authored-companion-01-v002\`; `docs\asset-reviews\2026-07-23-self-authored-companion-01-v002.md` | Local preview artifacts and review note     | Partial — local, untracked working-tree materials were inspected; the review itself records rejection, not acceptance.                                             | No — no public-use license, caption, accessibility description, owner approval, or registry record. |
| `CH-E-007`  | The self-authored concept and turnaround are documented as image-generation/reference material; their reviews explicitly say they are not VRM, web-selectable, or Unity-delivery assets.                            | `F:\codex_project\3d_project\docs\asset-reviews\2026-07-22-self-authored-companion-01-concept-v001.md`; `docs\asset-reviews\2026-07-23-self-authored-companion-01-turnaround-v001.md`              | Local generated reference and review notes  | Partial — working-tree documentation identifies them as generated/reference material.                                                                              | No — generated references cannot be portfolio evidence or identity material.                        |
| `CH-E-008`  | The repository has an asset-review gate that requires provenance, license, technical review, human review, and owner decision before a candidate is accepted; the wrapper remains empty before that gate completes. | `F:\codex_project\3d_project\assets\reviews\light-real\README.md`                                                                                                                                  | Asset-governance documentation              | Confirmed from tracked repository file; it establishes a process rule, not an accepted asset.                                                                      | No — no accepted review record was supplied.                                                        |
| `CH-E-009`  | The candidate repository’s current audit snapshot contains uncommitted and untracked work, so its working-tree artifacts require owner stabilization before any source is treated as release evidence.              | `git -C F:\codex_project\3d_project status --short` inspected 2026-07-25; `git log --oneline -8`                                                                                                   | Repository audit                            | Confirmed at audit time; time-bound repository-state fact only.                                                                                                    | No — source is mutable and has no publication decision.                                             |

## Claim matrix

| Claim                                                                                                                                     | Status       | Evidence / editorial boundary                                                                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| A local character-asset prototype has a structured, versioned preview-and-approval workflow.                                              | Confirmed    | `CH-E-001`, `CH-E-002`. Describe only this technical workflow.                                                                           |
| The repository uses explicit confirmation before its documented export/delivery path.                                                     | Confirmed    | `CH-E-001`; this is a workflow rule, not evidence that a person completed every local run.                                               |
| The candidate includes local, non-public preview and validation artifacts.                                                                | Partial      | `CH-E-004` to `CH-E-006`. Their state and file presence are inspectable, but rights, disclosure, and product relevance are not resolved. |
| The project has a real public Desktop Girlfriend product experience.                                                                      | Not verified | The audited material is primarily an asset/character pipeline; it does not establish a public app or release.                            |
| The project has long-term memory, emotion, or proactive interaction.                                                                      | Not verified | No inspected source supports these product-behavior claims.                                                                              |
| The project has demonstrated user value, user adoption, market validation, or business results.                                           | Not verified | No metrics, user research, commercial record, or public release evidence was supplied.                                                   |
| A controlled asset pipeline can be a useful research component for a future companion experience.                                         | Hypothesis   | Plausible research direction, not a demonstrated product outcome.                                                                        |
| The next iteration should retain explicit approval, provenance, and quality gates while validating a more coherent character-asset route. | Hypothesis   | Grounded in `CH-E-006` and `CH-E-008`, but it remains a proposed direction.                                                              |

## Technical boundaries and current limitations

- The confirmed system is an asset/character pipeline, not evidence of an
  interactive desktop companion.
- The documented local UI is loopback-only and intentionally lacks accounts,
  authentication, billing, hosted jobs, and cloud deployment (`CH-E-003`).
- The current formally usable path is described in
  `F:\codex_project\3d_project\docs\project-status\2026-07-22-current-progress-and-problems.md`
  as a restricted low-poly free-asset route; the light-real reviewed style is
  unavailable pending accepted assets. This remains a working-tree status note,
  not a public product claim.
- The V002 self-authored visual experiment was rejected for revision; its review
  concludes that the basic procedural Blender route cannot meet the selected
  character-quality target (`CH-E-006`).
- The reviewed generated concept and turnaround are references only. They must
  remain clearly classified as generated and cannot become project evidence or
  portfolio identity material (`CH-E-007`).
- A local `succeeded` version file is not proof of public delivery, end-user
  use, asset rights, or relevance to the intended Companion Habitat narrative
  (`CH-E-005`).

## Unresolved questions

1. What real, approved product scope connects this asset pipeline to a Desktop
   Girlfriend/Companion Habitat experience, if any?
2. Are there verified interaction artifacts for dialogue, memory, emotion,
   initiative, presence, or safety boundaries? None were located in this audit.
3. Which local artifacts, if any, have an owner-approved public narrative,
   publication date, and disclosure level?
4. Which source assets have rights that permit portfolio publication, and what
   attributions, generated-media disclosures, captions, and accessibility
   descriptions are required?
5. Has a stable, owner-reviewed visual baseline been accepted after the V002
   rejection? No such acceptance record was located.

## Missing-asset list

- A rights-cleared, owner-approved public hero asset tied to an accepted
  Companion Habitat capability.
- Rights-cleared evidence media for each public technical claim, with source,
  license, publication status, alt text/caption/transcript, and `OH-01`
  association recorded in the Asset Registry.
- Approved media showing any actual companion interaction, if that interaction
  exists and is within the intended public scope.
- An approved, non-generated identity asset if the portfolio needs one; the
  inspected generated concept/turnaround may not fill this role.
- A public technical diagram or architecture artifact approved for disclosure.
- A confirmed publication decision and final disclosure review for every asset.

## Readiness conclusion

`OH-01` remains metadata-only `pending` and unpublished. This evidence map
improves editorial certainty about the candidate repository’s narrow asset
pipeline and its limits, but it provides no publishable bilingual narrative and
no registry-eligible public asset. Do not promote the Observation until the
missing narrative, rights-cleared evidence, technical disclosure, and
publication review pass their existing gates.
