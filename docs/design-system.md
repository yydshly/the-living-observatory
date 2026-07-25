# Visual foundation

The visual system uses quiet science-fiction cues: a near-black observation field, restrained instrument lines, readable warm-white text, and isolated mission accents. It deliberately avoids dashboard density and keeps human reading surfaces solid.

## Tokens

- `tokens.css` is the source of semantic color, surface, typography, spacing, border, interaction, layering, shadow, and opacity tokens.
- All typography uses system font stacks. Body text is `1rem` with a `1.6` line height; human-facing text uses sentence case. `telemetry-label` is reserved for concise uppercase labels.
- Mission accents are signal/state values only. They are not page backgrounds.
- `surface-reading` is opaque. `surface-glass` is decorative and does not apply blur or host long-form reading text.

## Motion

`motion.css` supplies opt-in entrance, reveal, transition, and ambient primitives. Its duration bands are micro 120 +/- 20 ms, UI 240 +/- 20 ms, spatial 1.2 +/- 0.8 s, and ambient 4-8 s. Breathe, Scan, Resonate, Sequence, and Converge are named vocabulary for later opt-in use only; no page currently attaches them.

Under `prefers-reduced-motion: reduce`, transitions become effectively immediate and nonessential animations and transforms are suppressed.

## Accessibility

The focus token gives keyboard focus both an outline and a high-contrast ring. Never remove focus outlines without this replacement. `FocusRing` is an as-child primitive: it accepts a linked anchor or enabled native button, non-hidden input, select, or textarea, then applies the focus class directly to that element without inserting a wrapper. Input types are evaluated case-insensitively, so hidden inputs are always rejected. It rejects other children. Interactive targets use the `44px` minimum token. `SkipLinks` is a generic navigation primitive, while `ContentFrame` and `ResearchSection` establish labelled semantic sections. `ObservationMetadata` presents status as readable text, never color alone.
