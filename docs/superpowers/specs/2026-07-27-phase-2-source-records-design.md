# Phase 2 source records design

## Purpose

Advance The Living Observatory with a small batch of real, source-bound public records. The batch makes existing public work discoverable without turning repository documentation into unsupported product, user, market, or performance claims.

This phase is a content-evidence phase. It does not redesign the Homepage, create visual media, add AI functionality, or turn any pending project into a claimed finished product.

## Approved source map

| Observation space | Public record title | Primary public source | Pinned source snapshot | Supporting source | Public posture |
| --- | --- | --- | --- | --- | --- |
| OH-02 Signal Scanner | AI Frontier Radar | `https://github.com/yydshly/ai-frontier-radar` | `bcbcf66adbd6fbd17ce922498ded37af303de823` | None | Source-bound V1.0-beta local-workflow record |
| OH-04 Emotion Cinema | Video Capability Lab | `https://github.com/yydshly/share-get-video` | `edd3c22d777c32fd67c4028483297c31995e0a3b` | `https://github.com/yydshly/chalk-news-video` at `c03f0fcf8c841b8806ce6b3b212b825469bdef3a` | Source-bound video-generation capability research record |
| OH-05 Autonomous Core | MCP 2099 Agent Console | `https://github.com/yydshly/mcp-2099-agent-console` | `2c9a399513b00e5c250e8e363207af97538d4c6b` | None | Source-bound local-mock agent-console record |

`OH-03 Voice Chamber` remains `pending`. The approved sources do not prove an independent voice-interaction project. No public record, project card, or inferred capability is created for OH-03.

## Editorial model

Each approved entry is an Observation record with a real project source, not a marketing case study. It must preserve the existing seven-part Observation structure:

1. Signal
2. Question
3. Hypothesis
4. Experiment
5. Experience
6. Discovery
7. Next Unknown

Every substantive sentence must have a claim label: `Confirmed`, `Partial`, `Hypothesis`, or `Not verified`. The source snapshot is the maximum factual boundary. A source statement about local demo, mock, planned work, a checkpoint, or a current limitation must remain qualified that way in both languages.

## Record-specific boundaries

### OH-02 — AI Frontier Radar

The record may state that the pinned README documents a V1.0-beta, first-usable-loop local system and describes a workflow from AI-source discovery through a candidate pool, generation queue, InsightCard, bilingual understanding, user judgement, and Markdown export.

It must not claim global coverage, continuous real-time monitoring, a public SaaS, autonomous coverage of all AI news, user adoption, business value, reliability, or the future daily-radar and voice directions as completed capabilities.

### OH-04 — Video Capability Lab

The public record title is `Video Capability Lab`; `Emotion Cinema` remains the Observatory research-space name. The record may describe the pinned README's capability-validation framing and must distinguish its listed states: Real, Manual, Mock, and Reserved. It may note that the supporting chalk-news-video repository documents a sample pipeline that can produce `output.mp4` from its sample input.

It must not relabel the source as an AI music-video product, claim that all eight routes generate real video, present sample output as externally validated production quality, or claim that real-news fetching, LLM use, TTS, digital humans, or multi-topic generation are implemented in the supporting repository.

### OH-05 — MCP 2099 Agent Console

The record may state that the pinned README documents a cinematic React/WebGL agent-console frontend with a Local Mock adapter and a shared Agent Platform contract. It may accurately distinguish the documented local demonstration flow from the future remote adapter.

It must not state or imply a live backend, production agent platform, real runtime events, customer use, operational reliability, or business-domain deployment.

## Assets and links

- The public GitHub README at each pinned commit is the only initial evidence asset.
- A record may link to its approved GitHub repository and exact pinned commit URL.
- No screenshots, video, audio, logo, illustration, generated art, metrics, or external media are added in this phase.
- Supporting chalk-news-video material is evidence only for claims explicitly tied to that repository. It is not evidence for the primary Video Capability Lab source unless a claim map names both sources.
- Every source document asset is registered with provenance, license/public availability, accessibility description, publication status, and Observation association before publication.

## Public experience

When a record passes its content and asset gates, it may appear through the existing public routes and Homepage published-record components:

- `/observations/ai-frontier-radar`
- `/observations/video-capability-lab`
- `/observations/mcp-2099-agent-console`

The Homepage may display only records whose `readiness` is `ready` and `publicationStatus` is `published`. Entries that fail a gate remain absent from public navigation, metadata, sitemap, and Homepage records.

No separate visual system, project-card style, public route class, CMS, 3D layer, or new interaction model is introduced.

## Required evidence workflow

For every candidate record:

1. Capture the repository identity, default branch, pinned commit, README, repository file structure, documented tests, and release or limitation documents.
2. Create an Evidence Map with source URL, commit, file path, claim supported, evidence type, authenticity, and public availability.
3. Create a Claim Matrix that separates confirmed implementation, partial support, hypotheses, future work, mocks, manual steps, and unverified claims.
4. Produce bilingual seven-part narrative drafts with evidence references and owner-review flags.
5. Register source-document assets and run the existing Content Readiness and Asset Governance gates.
6. Create a publication candidate only after the gates pass; otherwise retain `pending` without exposing it publicly.

## Acceptance criteria

- Every factual public claim resolves to one of the pinned source snapshots.
- The three records use the exact titles and Observation mappings above.
- OH-03 remains unpublished and absent from public query results.
- AI Frontier Radar is described as a local, V1.0-beta first-usable-loop record, not a public SaaS or universal AI-news system.
- Video Capability Lab preserves all Real, Manual, Mock, and Reserved distinctions; the supporting pipeline's excluded capabilities remain excluded.
- MCP 2099 Agent Console preserves the Local Mock / future remote-adapter distinction.
- No new visual asset is registered as evidence without a real source and public-use decision.
- Both locales preserve the same factual boundaries.
- Existing public boundary, sitemap, metadata, keyboard, responsive, reduced-motion, static-export, content, asset, unit, and browser checks remain green after implementation.

## Out of scope

- OH-03 Voice Chamber publication.
- New screenshots, recordings, demos, generated visuals, or project-performance claims.
- Homepage visual redesign or Signal Lens changes.
- New backend services, CMS, agents, WebGL/Three.js, live feeds, accounts, contact forms, or analytics.
- Rebuilding the source projects themselves.

## Decision record

This phase trades breadth for accurate source visibility: three evidence-bounded records may be prepared, while one unsupported Observation remains pending. The source documents provide a defensible public starting point; later owner-approved evidence and visual assets can deepen each record without rewriting its factual boundary.
