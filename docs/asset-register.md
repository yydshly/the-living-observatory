# Asset register and provenance governance

The Asset Registry is the single source of truth for every visual, audio, video, 3D, or document asset that may be used publicly. An entry is created only after the real material is supplied. It is not a planning board and it must never be used to stand in for missing work.

## Current baseline

Four commit-pinned public README source documents are registered as evidence for the Phase 2 source records. They record repository documentation, never runtime proof.

| Asset ID                             | Observation | Commit-pinned README source                                                                                                                                                                        | Status                                                                  |
| ------------------------------------ | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `oh02-ai-frontier-radar-readme`      | OH-02       | [`yydshly/ai-frontier-radar` README at `bcbcf66adbd6fbd17ce922498ded37af303de823`](https://github.com/yydshly/ai-frontier-radar/blob/bcbcf66adbd6fbd17ce922498ded37af303de823/README.md)           | Published, public-use-cleared source evidence                           |
| `oh04-video-capability-lab-readme`   | OH-04       | [`yydshly/share-get-video` README at `edd3c22d777c32fd67c4028483297c31995e0a3b`](https://github.com/yydshly/share-get-video/blob/edd3c22d777c32fd67c4028483297c31995e0a3b/README.md)               | Published, public-use-cleared source evidence                           |
| `oh04-chalk-news-video-readme`       | OH-04       | [`yydshly/chalk-news-video` README at `c03f0fcf8c841b8806ce6b3b212b825469bdef3a`](https://github.com/yydshly/chalk-news-video/blob/c03f0fcf8c841b8806ce6b3b212b825469bdef3a/README.md)             | Published, public-use-cleared supporting source evidence for OH-04 only |
| `oh05-mcp-2099-agent-console-readme` | OH-05       | [`yydshly/mcp-2099-agent-console` README at `2c9a399513b00e5c250e8e363207af97538d4c6b`](https://github.com/yydshly/mcp-2099-agent-console/blob/2c9a399513b00e5c250e8e363207af97538d4c6b/README.md) | Published, public-use-cleared source evidence                           |

OH-03 is the only Observation with a pending asset intake record:

| Observation | Project       | Intake state |
| ----------- | ------------- | ------------ |
| OH-03       | Voice Chamber | pending      |

The pending intake truthfully states that a source file, provenance, rights information, and public-ready description have not been supplied. A pending intake has no path, URL, source claim, license claim, asset title, or asset description.

## Before registering a real asset

Collect and record all of the following:

- A stable asset ID and a plain-language name.
- The asset type: `image`, `video`, `audio`, `model`, or `document`.
- Source type, named owner/source, acquisition date, and, when available, an HTTPS source URL.
- Associated Observation ID or IDs.
- One authenticity classification: `evidence`, `presentation`, `identity`, `generated`, or `pending`.
- License status and publication status.
- Exactly one local public path or HTTPS external URL.
- A truthful description and media-appropriate accessibility metadata.

Published assets must have a known source and a public-use license: `public-use-cleared`, `creative-commons`, or `public-domain`. `restricted` and `unknown` material remains unpublished. Evidence must be real original, commissioned, licensed, or public-domain material. Generated material is never evidence and cannot be referenced as evidence.

## Paths and storage

For a local registered asset, use this convention:

```
/assets/<classification>/<asset-id>/<filename>
```

For assigned mission material, use:

```
/assets/projects/<mission-slug>/<asset-id>/<filename>
```

The asset ID directory must match the registry ID. Do not use traversal segments, backslashes, or a bare filename. External assets must use `https://`.

The reserved locations are:

- `evidence/`, `presentation/`, and `identity/` for their respective classifications.
- `generated/` only for generated assets; generated files must not be placed in evidence or identity folders.
- `projects/<mission-slug>/` for mission-specific registered material.
- `video/` for supplied videos and posters; captions/transcripts are registered references, kept with their supplied delivery material or a documented linked asset.
- `audio/` for supplied audio and transcript material.
- `3d/` for supplied 3D source and delivery files.
- `fallbacks/` for real fallback files that are separately registered.
- `pending/` remains empty until a real, properly registered asset is eligible for local delivery.

Empty folders contain only `.gitkeep`. No visual placeholder, generated file, screenshot, media file, or substitute asset belongs in this repository.

## Accessibility and delivery

Every registry entry needs a non-empty truthful description. Images require alt text. Video requires a visual description; spoken video also needs a usable caption or transcript reference. Audio needs a transcript reference. 3D models need a visual description, and documents need a document summary. Dimensions, duration, posters, captions, transcripts, and fallbacks may be stored as technical delivery metadata once real materials exist.

## Publication gate

`npm run validate:assets` validates the registry against the existing `contentRegistry.assets` `AssetReference` records. Production builds invoke it before `next build`. A content reference must resolve to a registered asset with the same Observation association, published status, and public-use license. It cannot resolve to an unknown, pending, unpublished, restricted, or generated-as-evidence-or-identity asset.

Content AssetReferences may state `usage` as `evidence`, `presentation`, or `identity`. Generated material may be presented when disclosed as such, but it must never be declared or referenced as evidence or identity.

When validation fails, correct the cited Observation ID, asset ID, and field. Do not weaken validation or substitute missing material.
