# Asset register and provenance governance

The Asset Registry is the single source of truth for every visual, audio, video, 3D, or document asset that may be used publicly. An entry is created only after the real material is supplied. It is not a planning board and it must never be used to stand in for missing work.

## Current baseline

There are no registered assets. The following Observation IDs have a pending intake record only:

| Observation | Project           | Intake state |
| ----------- | ----------------- | ------------ |
| OH-01       | Companion Habitat | pending      |
| OH-02       | Signal Scanner    | pending      |
| OH-03       | Voice Chamber     | pending      |
| OH-04       | Emotion Cinema    | pending      |
| OH-05       | Autonomous Core   | pending      |

Every current intake truthfully states that a source file, provenance, rights information, and public-ready description have not been supplied. A pending intake has no path, URL, source claim, license claim, asset title, or asset description.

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
