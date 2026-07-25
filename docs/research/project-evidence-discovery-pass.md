# Existing Project Evidence Discovery Pass

**Audit date:** 2026-07-25 (Asia/Shanghai)  
**Method:** read-only local archival audit; no audited project was modified, copied from, staged, or committed.  
**Public-availability rule:** a local directory or Git repository does not establish public availability.

## Audited scope

The audit considered the following project directories beneath `F:\codex_project`, excluding the Living Observatory worktree itself as a source of product evidence:

- `F:\codex_project\3d_project` (Git repository; branch `main`; observed HEAD `e7db98ae04d4a84283c7ed1a2e4e1703e46fd5e7`; locally dirty at inspection)
- `F:\codex_project\blender_mcp` (Git repository; branch `main`; observed HEAD `926370a5d8ac71739cb3bba29b3f4d4a0184a773`; clean at inspection)
- `F:\codex_project\0724网页探索` (Git repository; branch `feature/trevor-homepage`; observed HEAD `6d5e2bb26a34a850786f31493a5f544509f04713`; locally dirty at inspection)
- `F:\codex_project\3d_project_runtime` (local runtime/dependency directory, not treated as a repository)

Top-level planning Markdown files under `F:\codex_project` were also enumerated, but were not treated as product proof. Existing Observatory documents were used only to identify the `Desktop Girlfriend` candidate and were not used as evidence below.

Searches were bounded to readable project documentation, source, configuration, and test files (`*.md`, `*.py`, `*.mjs`, `*.js`, `*.ts`, `*.tsx`, `*.json`, `*.yml`, `*.yaml`). Dependency/build/media-heavy directories were excluded from text search: `node_modules`, `Library`, `Logs`, `tools`, `python-env`, `output`, `.next`, `test-results`, `assets/_backup*`, and `downloads`. This pass did not hash or exhaustively inspect media; named local artifacts are recorded only where directly inspected.

## OH-01 — Companion Habitat (Desktop Girlfriend)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| Repository README identifies a local Desktop Girlfriend 3D asset-generation prototype and documents local `generate`, `revise`, `approve`, and `export` commands. | README / workflow documentation | `F:\codex_project\3d_project\README.md:1, 35-39, 64-68, 93-94` | A local repository explicitly describes a Desktop Girlfriend asset workflow with the documented command sequence. It does not prove a deployed Companion Habitat, conversation, relationship behavior, or user experience. | private/local only | Product-to-observation owner confirmation; runnable Companion Habitat application evidence; interaction/voice/relationship behavior evidence; deployment/release record; rights and publication decision. |
| The command-line source defines the local workflow commands, including generate/revise/approve/export and product preview/delivery commands. | Source code | `F:\codex_project\3d_project\src\desktop_girlfriend_assets\cli.py:112-172` | The checked local source registers these command interfaces. It does not establish that every command completed successfully on a given system or is publicly available. | private/local only | Execution log linked to an attributable product build; public endpoint or release; owner confirmation that this asset pipeline is the intended OH-01 project. |
| A local version record for `gentle-brunette-dress/v001` states `state: "succeeded"`; its same directory contains approval, VRM validation, Unity validation, VRM, and three preview files. The directly inspected Unity validation record reports `ok: true` and `unityImportResult: "imported_and_instantiated"`. | Local version record and artifact inventory | `F:\codex_project\3d_project\runs\gentle-brunette-dress\v001\version.json`; `F:\codex_project\3d_project\runs\gentle-brunette-dress\v001\ValidationReport.json`; same-directory inventory observed 2026-07-25 | One local version record and its listed local validation artifacts exist. The report supports only the recorded local validation fields; it is not evidence of visual quality, rights clearance, public release, or a Companion Habitat product. | private/local only | Provenance/licensing for any shown artifact; disclosure approval; accessibility descriptions; current reproducible build status; product-level evidence beyond the asset pipeline. |

## OH-02 — Signal Scanner (AI Frontier Radar)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| No attributable material located by the scoped exact-name searches for `Signal Scanner` and `AI Frontier Radar`. | Scoped zero-result discovery record | Searched 2026-07-25 in `F:\codex_project\3d_project`, `F:\codex_project\blender_mcp`, `F:\codex_project\0724网页探索`, and `F:\codex_project\3d_project_runtime` using the bounded method above; both `rg -l -i` searches exited `1` (no matches). | Within this defined local scope, no file bearing either exact project name was located. This does not establish that the project is absent elsewhere or that any capability is absent. | not assessed | Attributable repository, README, source/configuration, test or report; real scan/radar output; media with provenance; release/deployment and owner publication decision. |

## OH-03 — Voice Chamber (Voice Lab)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| No attributable material located by the scoped exact-name searches for `Voice Chamber` and `Voice Lab`. | Scoped zero-result discovery record | Searched 2026-07-25 in `F:\codex_project\3d_project`, `F:\codex_project\blender_mcp`, `F:\codex_project\0724网页探索`, and `F:\codex_project\3d_project_runtime` using the bounded method above; both `rg -l -i` searches exited `1` (no matches). | Within this defined local scope, no file bearing either exact project name was located. This does not establish that the project is absent elsewhere or that any voice capability is absent. | not assessed | Attributable repository, documentation, source/test evidence for voice behavior, audio samples with provenance/transcripts, and owner publication decision. |

## OH-04 — Emotion Cinema (AI MV Generator)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| No attributable material located by the scoped exact-name searches for `Emotion Cinema` and `AI MV Generator`. | Scoped zero-result discovery record | Searched 2026-07-25 in `F:\codex_project\3d_project`, `F:\codex_project\blender_mcp`, `F:\codex_project\0724网页探索`, and `F:\codex_project\3d_project_runtime` using the bounded method above; both `rg -l -i` searches exited `1` (no matches). | Within this defined local scope, no file bearing either exact project name was located. This does not establish that the project is absent elsewhere or that any image/video-generation capability is absent. | not assessed | Attributable repository, workflow documentation, source/test evidence, generated media with provenance and rights, and owner publication decision. |

## OH-05 — Autonomous Core (AI Agent / Skill)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| No attributable material located by the scoped exact-name search for `Autonomous Core`. | Scoped zero-result discovery record | Searched 2026-07-25 in `F:\codex_project\3d_project`, `F:\codex_project\blender_mcp`, `F:\codex_project\0724网页探索`, and `F:\codex_project\3d_project_runtime` using the bounded method above; `rg -l -i` exited `1` (no matches). | Within this defined local scope, no file bearing the exact observation name was located. This does not establish that an agent/skill project is absent elsewhere or that it lacks capabilities. | not assessed | Attributable repository, agent/skill specification, bounded action traces or tests, safety/permission documentation, media/report evidence, and owner publication decision. |

## Unattributed candidates (not observation evidence)

| Found Evidence | Evidence Type | Source Location | Claim Supported | Public Availability | Missing Materials |
| --- | --- | --- | --- | --- | --- |
| A local MCP server describes and registers two fixed, zero-argument Blender tools: `create_warm_bedroom` and `render_warm_bedroom`. | README and source code | `F:\codex_project\blender_mcp\README.md:1-16`; `F:\codex_project\blender_mcp\src\server.mjs:39-72, 294-329`; `F:\codex_project\blender_mcp\tests\server.test.mjs:18-29, 92-109` | A local MCP tool server and tests for two named tools exist. No source inspected associates it with OH-05 or calls it Autonomous Core; it is therefore not counted as OH-05 evidence. | private/local only | Explicit owner association to an Observation; agent/skill scope and autonomy evidence; public-release decision. |
| A local Next.js project README identifies a Trevor Noah homepage study. | README | `F:\codex_project\0724网页探索\README.md:1-21` | The local project self-identifies as a homepage visual study. No source inspected associates it with Emotion Cinema or an AI MV generator; it is therefore not counted as OH-04 evidence. | private/local only | Explicit owner association to an Observation; attributable AI MV workflow/product evidence; media provenance and publication decision. |

## Mapping summary

- OH-01 Companion Habitat: **3** attributable local evidence records, all limited to a Desktop Girlfriend asset-generation pipeline and one local version/validation record. This is not proof of a Companion Habitat experience.
- OH-02 Signal Scanner: **0** attributable product-evidence records in the scoped audit.
- OH-03 Voice Chamber: **0** attributable product-evidence records in the scoped audit.
- OH-04 Emotion Cinema: **0** attributable product-evidence records in the scoped audit.
- OH-05 Autonomous Core: **0** attributable product-evidence records in the scoped audit.

OH-02 through OH-05 remain without attributable product evidence. OH-01 has limited attributable local asset-pipeline evidence, but remains without evidence of the relationship/product experience named by the Observation.
