# The Living Observatory — Design Specification

**Document status:** Ready for product review  
**Date:** 2026-07-25  
**Product type:** Personal AI Creator Portfolio  
**Primary platform:** Responsive website, desktop-first and fully usable on mobile  
**Primary language:** English, with complete Simplified Chinese localization  
**Concept:** A living observatory that studies how intelligence enters human life, thought, expression, and action

---

## 0. Product Definition

### 0.1 Product goal

Turn a portfolio of AI experiments into a coherent, memorable experience that communicates one long-term research thesis:

> Exploring what happens when intelligence begins to live with us.

The website must help a new visitor:

1. Understand the creator's identity and thesis within 5 seconds.
2. Recognize the five projects as parts of one continuous inquiry within 30 seconds.
3. Enter and understand at least one project within 3 minutes.
4. Leave with a clear reason to remember, follow, or contact the creator.

### 0.2 Primary audiences

| Audience | What they need | Desired outcome |
|---|---|---|
| AI builders and independent creators | Original thinking, experiments, methods | Follow the work or start a conversation |
| Product and design leaders | Product judgment, system thinking, narrative clarity | Consider collaboration or hiring |
| Engineers and technical peers | Evidence that the ideas are real and built | Explore implementation depth and exchange ideas |
| Curious general visitors | A legible, emotionally engaging entry into AI | Understand the thesis without technical knowledge |

### 0.3 Core positioning

**Role:** Independent AI Creator  
**Method:** Build to Understand  
**Theme:** Living with Intelligence  
**Brand character:** Curious, precise, intimate, unfinished  

The creator is not positioned as a futurist predicting distant outcomes. The creator builds concrete experiments to observe emerging human–AI relationships.

### 0.4 Experience principles

1. **Clarity before spectacle.** The thesis and primary action must be legible before the visual system becomes complex.
2. **One world, five observations.** Projects are not isolated cards; each is a different observation of the same phenomenon.
3. **Present tense, not archive.** The site feels active and evolving. Every project ends with an open question.
4. **Space is navigation, not a puzzle.** A visitor must never need to “learn controls” to access work.
5. **Evidence grounds imagination.** Atmospheric assets create the world; real product screenshots and demonstrations prove the work.
6. **Sound is optional.** Audio adds depth only after explicit user action and never carries essential information.
7. **Every spatial interaction has a direct alternative.** Keyboard, touch, reduced-motion, low-performance, and Index View experiences expose the same content.

### 0.5 Non-goals

- The site is not a résumé-first programmer homepage.
- It is not an open-world game or free-flight 3D environment.
- It is not a generic cyberpunk interface.
- It does not hide project content behind long mandatory intros.
- It does not use invented usage metrics, testimonials, or research findings.
- It does not require AI chat to understand or navigate the portfolio.

### 0.6 Product success metrics

Metrics are directional product signals, not public claims:

- At least 70% of new desktop sessions expose the thesis and primary action without scrolling.
- At least 45% of visitors open one observation.
- At least 20% of visitors open two or more observations or a Field Note.
- Median time from landing to first project open is under 45 seconds.
- At least 60% of project visitors reach “Discovery.”
- At least 8% of qualified sessions open a contact channel or external profile.
- Fewer than 5% of sessions exit during a forced loading or intro state; the design should contain no forced intro longer than 1.2 seconds.

---

## 1. User Journey

### 1.1 First-time visitor timeline

| Time | What the visitor sees | What the visitor understands | Intended feeling/action |
|---|---|---|---|
| **0 seconds** | Near-black space, one faint living signal, station label, immediately visible “Skip to Index” | This is a deliberate digital environment, not a normal portfolio template | Curiosity without confusion |
| **5 seconds** | Main thesis, creator role, “Enter Observatory” CTA, five distant signal traces beginning to appear | This creator builds AI experiments about living with intelligence | Decide to enter or use the direct index |
| **30 seconds** | Observation Map with five named missions and one-line questions | The projects cover companionship, information, voice, emotion, and agency under one thesis | Focus a mission that matches personal interest |
| **3 minutes** | One project explored through Signal → Question → Experiment → Discovery; adjacent missions remain accessible | The work is real, the creator has a method, and the research is ongoing | Continue to another mission, read a Field Note, or contact the creator |

### 1.2 Detailed first-visit journey

#### Phase A — Arrival

- Visitor lands on `/`.
- Text and navigation render immediately.
- A visual signal fades in behind the content.
- No sound autoplays.
- The visitor can:
  - enter the observatory,
  - skip directly to the project index,
  - switch language,
  - enable sound.

#### Phase B — Orientation

- The homepage explains the thesis in one sentence.
- The creator is identified as “Independent AI Creator.”
- A brief supporting sentence connects the thesis to real product experiments.
- The visitor never needs to infer whether this is art, a game, or a portfolio.

#### Phase C — Spatial entry

- Activating “Enter Observatory” transitions the central signal into the Observation Map.
- The camera or visual field moves inward along a controlled path lasting 1.4–1.8 seconds.
- Navigation becomes persistent.
- Five missions become independently focusable.

#### Phase D — Mission selection

- Hover, focus, swipe, or arrow-key movement selects a mission.
- Selection reveals:
  - mission name,
  - linked real project,
  - one research question,
  - project status,
  - estimated reading time.
- Activating the mission opens its project page.

#### Phase E — Project understanding

- The project opens with an immediate real product proof: screenshot, demo loop, or interaction footage.
- The visitor moves through the standardized research narrative.
- A compact mission rail shows progress through the seven sections.
- “Next Unknown” leads to:
  - the most closely related observation,
  - a relevant Field Note,
  - or the Observation Map.

#### Phase F — Relationship

- After meaningful exploration, the visitor sees a quiet contact invitation:

> If you are exploring similar questions, open a channel.

- The site offers email and selected social/profile links.
- There is no newsletter modal, forced chat, or interruption.

### 1.3 Returning visitor behavior

- The site may remember only local, non-sensitive visit state:
  - last opened mission,
  - visited missions,
  - language,
  - sound preference,
  - reduced visual mode.
- Returning visitors see a subtle line:

> Welcome back. Three observations remain unread.

- The main CTA becomes:

> Resume Observation

- A “Start from the beginning” option remains available.
- No personal identity is inferred or displayed.

---

## 2. Information Architecture

### 2.1 Sitemap

```text
/
├── /observations
│   ├── /observations/companion-habitat
│   ├── /observations/signal-scanner
│   ├── /observations/voice-chamber
│   ├── /observations/emotion-cinema
│   └── /observations/autonomous-core
├── /field-notes
│   └── /field-notes/{slug}
├── /observer
└── /index
```

### 2.2 Global navigation

Persistent after the homepage entry state:

- **Observatory** — returns to the Observation Map
- **Field Notes** — opens the research journal index
- **Observer** — opens About Observer
- **Index** — opens the direct, non-spatial content index
- **Sound** — Off by default; explicit On/Off control
- **Language** — EN / 中文

On desktop, navigation is a restrained horizontal instrument panel. On mobile, it becomes a bottom sheet or compact menu. “Index” must remain available in one interaction.

### 2.3 Page responsibilities

#### Homepage `/`

Purpose: Establish identity, thesis, atmosphere, and choice of entry.

Must answer:

- Where am I?
- Who made this?
- What is being explored?
- What should I do next?

#### Observation Map `/observations`

Purpose: Show the complete research territory and help the visitor select a mission.

Must answer:

- What are the five observations?
- How do they relate?
- Which one is most relevant to me?
- Which have I already visited?

#### Project Pages `/observations/{slug}`

Purpose: Prove the work and communicate the creator's product reasoning.

Must answer:

- What signal triggered this experiment?
- What was built?
- What was the experience?
- What was learned?
- What remains unresolved?

#### Field Notes `/field-notes`

Purpose: Show ongoing thinking between product releases.

Content types:

- Observation — a new pattern or behavior noticed
- Build Log — a product or technical decision
- Question — an unresolved research prompt
- Reflection — a longer synthesis across projects

Each note must link to zero or more observations and display date, note type, reading time, and status.

#### About Observer `/observer`

Purpose: Make the person behind the environment legible and contactable.

Content:

- Portrait or human proof
- Short first-person positioning statement
- “Build to Understand” working philosophy
- Current research themes
- Selected timeline of experiments
- Capabilities, described through outcomes rather than software lists
- Contact and external profiles

### 2.4 Index View `/index`

Index View is an accessibility and utility route, not a lesser experience.

It contains:

- Thesis and creator description
- Five project cards with real thumbnails
- Field Notes list
- About summary
- Contact links

It uses the same visual language but removes spatial movement, ambient canvas effects, and cinematic transitions.

---

## 3. Homepage Detailed Design

### 3.1 Homepage timeline

#### 0.0–0.4 seconds — Page enters

**Visible**

- Background: `#050608` near-black, with a slight blue-black radial lift at center.
- Top-left station mark:

> LIVING OBSERVATORY  
> STATION 0725

- Top-right:

> EN / 中文  
> SOUND OFF

- Bottom-right:

> Skip to Index

**Motion**

- Content is present from first paint.
- A faint central point increases from 0% to 18% opacity.
- No full-screen logo reveal.
- No content waits for 3D initialization.

#### 0.4–1.6 seconds — First signal

**Visible**

- The central point expands into a small irregular luminous core.
- A thin vertical telemetry line appears beside it.
- System text types in:

> RECEIVING SIGNAL  
> ORIGIN: HUMAN × INTELLIGENCE  
> STATUS: UNRESOLVED

**Motion**

- Core “breathes” on a slow 4.8-second cycle.
- One restrained scan passes across the field.
- Fine particles drift toward, rather than away from, the core.
- Type appears in grouped fades, not a character-by-character terminal cliché.

#### 1.6–3.2 seconds — Thesis appears

**Primary copy**

> Exploring what happens  
> when intelligence begins  
> to live with us.

**Supporting copy**

> I build AI experiments around companionship, sensemaking, voice, emotion, and agency.

**Identity**

> THE OBSERVER  
> Independent AI Creator

**Motion**

- Headline reveals line by line with 120 ms offsets.
- Five faint trajectories emerge behind the core.
- Each trajectory has a distinct movement signature, but mission names remain hidden.

#### 3.2–5.0 seconds — Choice becomes clear

**Primary CTA**

> Enter Observatory

**Secondary CTA**

> View Project Index

**Microcopy**

> Five active observations · Updated 2026

**Motion**

- CTA border resolves from a scanning line.
- The five trajectories settle into a stable constellation.
- The page then becomes user-controlled; no automatic navigation occurs.

#### After 5 seconds — Idle behavior

- The central core responds subtly to pointer proximity or device orientation.
- Every 12–18 seconds, one mission signal emits a low-intensity pulse.
- Idle motion never moves text or causes layout shifts.
- After 20 seconds without interaction, a single prompt appears:

> Follow a signal, or open the direct index.

- The prompt disappears after interaction and does not repeat.

#### User activates “Enter Observatory”

**Transition**

1. Headline and supporting copy move outward and fade to 20%.
2. The central core expands from approximately 80 px to 240 px.
3. Five trajectories stretch into spatial paths.
4. The view moves through the core.
5. The Observation Map resolves with one mission already focused.

**Duration**

- Standard motion: 1.4–1.8 seconds.
- Reduced motion: 150 ms crossfade.

**Continuity**

- The exact core from the homepage becomes the center of the map.
- The transition must feel like entering the same place, not loading a separate theme.

### 3.2 Homepage layout

#### Desktop

- Full viewport composition.
- Text block occupies the left 40–46% of the safe area.
- Living signal occupies the right-center 45–55%.
- Maximum headline width: 11–13 words per line across three lines.
- Navigation uses a 24–32 px viewport margin.

#### Tablet

- Text sits above the visual core.
- CTA remains visible without scrolling at common landscape sizes.
- Visual reactions use touch movement, not hover.

#### Mobile

- Text-first composition.
- Signal sits behind and below the headline at reduced intensity.
- Primary CTA remains above the fold at 360 × 800 CSS px.
- Cinematic entry becomes a short depth crossfade.
- “View Project Index” has equal discoverability to the spatial entry.

### 3.3 Homepage visual elements

1. **Living Core** — the recurring brand object; irregular, precise, organic but not biological.
2. **Five Trajectories** — previews of the five observations.
3. **Telemetry Layer** — small labels that establish the observatory world.
4. **Human Copy Layer** — plain-language thesis and creator identity.
5. **Navigation Layer** — always crisp and unaffected by depth or blur.

### 3.4 Homepage interaction states

- **Loading:** Text and CTAs remain active; the core uses a lightweight fallback.
- **Pointer focus:** Core leans by no more than 4 degrees or 12 px.
- **Keyboard focus:** Clear 2 px high-contrast ring; Enter activates.
- **Touch:** One tap focuses, second tap is not required for the primary CTA.
- **Reduced motion:** No camera travel, parallax, particle drift, or breathing scale.
- **Low performance:** Static rendered core image plus CSS opacity transitions.
- **Sound enabled:** Ambient layer fades in over 800 ms; no sudden stinger.

---

## 4. Observation Map

### 4.1 Purpose

The Observation Map is the primary project-selection interface. It must combine spatial memory with fast comprehension.

The central idea:

> One core phenomenon—intelligence entering human life—observed through five different relationships.

### 4.2 Spatial model

- A living core remains at the center.
- Five missions occupy stable positions around it.
- Connections between missions show conceptual relationships.
- The layout is not a literal solar system; paths are irregular observational vectors.
- The user rotates or shifts the view within a limited range. There is no free camera.

### 4.3 Mission system

| ID | Observation | Real project | Core question | Visual signature | Sound signature |
|---|---|---|---|---|---|
| OH-01 | **Companion Habitat** | Desktop Girlfriend | Can AI become a relationship that persists? | Warm coral memory points gathered around a protected interior | Soft pulse and distant room tone |
| OH-02 | **Signal Scanner** | AI Frontier Radar | Can AI help us understand a world changing faster than attention? | Cyan scanning planes and moving data traces | Narrow sweep and short data ticks |
| OH-03 | **Voice Chamber** | Voice Lab | What changes when intelligence has a voice? | Violet waveforms folding into a resonant chamber | Breath, harmonic tone, waveform shimmer |
| OH-04 | **Emotion Cinema** | AI MV Generator | Can AI translate feeling into images and stories? | Amber-magenta frames moving like fragmented film | Projector-like rhythm and tonal swell |
| OH-05 | **Autonomous Core** | AI Agent / Skill | When does an assistant become an agent? | Acid-green decision paths converging on a dark core | Relay click and low computational hum |

Color is never the only identifier. Every mission also has a number, name, geometry, motion pattern, and label.

### 4.4 Mission states

#### Dormant

- 35–45% visual intensity.
- Mission number and short name remain readable.
- Slow ambient movement only.

#### Focused

- Mission expands by no more than 8%.
- Related path to the central core brightens.
- Information panel opens.
- Other missions reduce slightly but remain visible.

#### Visited

- A thin completed orbit or ring appears.
- Label displays:

> OBSERVED

- The mission remains fully accessible.

#### Current / in progress

- Displays:

> ACTIVE OBSERVATION

- A slow live pulse indicates ongoing work.

#### Archived

- Used only if a project is intentionally frozen.
- Displays:

> OBSERVATION CLOSED · FINDINGS PRESERVED

- Archived does not mean hidden.

### 4.5 Focus panel

On mission focus, show:

> OH-01  
> COMPANION HABITAT  
> Desktop Girlfriend  
>  
> Can AI become a relationship that persists?  
>  
> ACTIVE OBSERVATION · 6 MIN  
>  
> Open Observation →

Optional secondary action:

> Preview Evidence

“Preview Evidence” opens one real product screenshot or a 6–10 second muted loop without leaving the map.

### 4.6 Controls

#### Desktop

- Pointer movement shifts the limited camera.
- Hover focuses a mission after 100 ms.
- Click opens it.
- Left/right arrows cycle missions.
- Enter opens focused mission.
- Escape returns focus to the core.
- `I` opens Index View only when focus is not in an input or link.

#### Mobile

- A restrained visual map occupies the top 42–48% of the viewport.
- A horizontally swipeable mission rail occupies the bottom.
- Swiping the rail updates the map focus.
- Tapping “Open Observation” opens the page.
- No pinch, drag-to-rotate, or hidden gestures are required.

#### Screen reader and keyboard-only

- The map is exposed as a titled list of five projects.
- Each item includes project name, question, status, and reading time.
- Spatial position is not announced because it has no semantic value.

### 4.7 Conceptual connections

Use restrained connecting paths:

- Companion Habitat ↔ Voice Chamber: voice increases perceived presence.
- Companion Habitat ↔ Autonomous Core: agency changes companionship.
- Signal Scanner ↔ Autonomous Core: understanding can lead to action.
- Voice Chamber ↔ Emotion Cinema: voice and image express internal states.
- Emotion Cinema ↔ Companion Habitat: emotional expression can deepen relationship.

Connections appear only when a mission is focused. They are explanatory, not decorative network clutter.

### 4.8 Map exit paths

The visitor can always:

- Open the focused observation.
- Open Index View.
- Read Field Notes.
- Open About Observer.
- Return to the homepage thesis.

---

## 5. Project Detail Template

### 5.1 Narrative model

Every project follows:

> Signal → Question → Hypothesis → Experiment → Experience → Discovery → Next Unknown

This sequence is a product-research narrative, not seven decorative chapter titles.

### 5.2 Page shell

Persistent elements:

- Mission ID and title
- Compact global navigation
- Section progress rail
- “Back to Map”
- Sound control
- Language control

Project pages are primarily editorial and evidence-led. Spatial effects support transitions between sections but do not reduce reading comfort.

### 5.3 Section specification

#### A. Signal

**Purpose:** Explain what changed in the world or in the creator's own experience to make this project necessary.

**Required content**

- One-sentence signal
- 40–90 word context
- Date or phase
- One real or source-grounded visual
- Project status

**Layout**

- Full-width opening proof.
- Mission title, real project title, and signal overlay or adjacent.
- Product screenshot or demo appears before conceptual art.

#### B. Question

**Purpose:** State the human question, not a feature request.

**Required content**

- One primary question, maximum 18 words in English
- Two supporting tensions
- Who experiences the problem

**Layout**

- Large typographic question.
- Two opposing statements sit on either side of a thin observational axis.

Example tension:

> Persistent enough to feel known  
> ↔  
> Respectful enough not to feel invasive

#### C. Hypothesis

**Purpose:** Make the bet explicit and falsifiable.

**Required content**

- “We believed…” statement
- Three design principles
- What would count as disconfirming evidence

**Layout**

- One primary hypothesis.
- Three principle cards or short statements.
- A small “Risk” block prevents hindsight storytelling.

#### D. Experiment

**Purpose:** Show what was actually built and why its boundaries were chosen.

**Required content**

- Scope of the prototype
- System or interaction diagram
- Three to five key capabilities
- Constraints and exclusions
- Creator's role

**Layout**

- Clear architecture or flow diagram.
- Real build artifacts, not atmospheric illustration.
- Technical depth may be expandable but is never required to understand the product.

#### E. Experience

**Purpose:** Let the visitor understand what using the product feels like.

**Required content**

- A three-to-five-step primary user flow
- Demo video or annotated screen sequence
- One defining interaction
- One edge or failure state

**Layout**

- Cinematic but controlled walkthrough.
- Each step pairs action with intended emotional effect.
- Demo media is muted by default and captioned.

#### F. Discovery

**Purpose:** Communicate honest learning.

**Required content**

- What worked
- What did not work
- What changed in the creator's understanding
- Confirmed evidence or clearly labeled qualitative observation

**Rules**

- Never fabricate adoption, retention, user counts, or test results.
- If formal user research was not conducted, use:

> Creator observation

or:

> Early qualitative signal

- Separate product outcome from personal interpretation.

#### G. Next Unknown

**Purpose:** Preserve the portfolio's present-tense research identity.

**Required content**

- One unresolved question
- One likely next experiment
- Related mission
- Relevant Field Note, if available

**Closing copy**

> The observation remains open.

**Actions**

- Follow Related Signal
- Return to Observation Map
- Open a Channel

### 5.4 Five-project content matrix

The following is launch copy direction. It may be refined for voice, but the meaning should remain stable.

#### OH-01 — Companion Habitat / Desktop Girlfriend

**Signal**

> AI can respond convincingly in a moment, yet most relationships disappear when the window closes.

The project begins from the gap between conversational fluency and continuity. A companion feels meaningful only when time, memory, mood, and initiative accumulate.

**Question**

> Can AI become a relationship that persists?

Supporting tensions:

- Remembering enough to feel known ↔ forgetting enough to remain safe
- Acting proactively ↔ respecting attention and boundaries

**Hypothesis**

> If an AI companion can maintain selective memory, emotional continuity, and appropriately timed initiative, users will experience it less as a session and more as an ongoing presence.

Design principles:

- Continuity over endless recall
- Initiative with visible boundaries
- Emotion as legible state, not manipulation

Disconfirming signal:

- Proactivity feels intrusive, or memory feels inaccurate and uncanny.

**Experiment**

- Persistent desktop presence
- Long-term and short-term memory layers
- Mood or emotional-state model
- Proactive interaction triggers
- User controls for memory, timing, and boundaries

Explicit exclusion:

- The prototype does not claim human consciousness or real emotion.

**Experience**

1. The companion becomes present on the desktop without demanding attention.
2. Conversation creates selective memories.
3. Time and events alter its visible emotional state.
4. It initiates contact only under defined conditions.
5. The user can inspect, correct, or remove remembered information.

Defining interaction:

> The companion references a relevant past moment without being prompted.

**Discovery**

- Continuity depends more on relevant recall than on memory volume.
- Proactivity changes the relationship more strongly than visual realism.
- Incorrect memory damages trust faster than a generic response.
- Emotional cues must explain behavior, not pressure the user.

These are design observations until supported by formal user research.

**Next Unknown**

> Can a companion develop over months without becoming repetitive, invasive, or emotionally manipulative?

Next experiment:

- A transparent memory and boundary-control model tested over longer periods.

Related signal:

- Autonomous Core

#### OH-02 — Signal Scanner / AI Frontier Radar

**Signal**

> The AI field changes faster than any individual can reliably read, compare, and contextualize.

The problem is not access to information. It is separating meaningful change from repeated announcements, hype, and fragmented sources.

**Question**

> Can AI help us understand a world changing faster than attention?

Supporting tensions:

- Fast enough to stay current ↔ careful enough to preserve context
- Personalized relevance ↔ protection from a narrow filter bubble

**Hypothesis**

> If AI clusters repeated information, preserves source provenance, and explains why a change matters, industry monitoring can become a sensemaking practice rather than an endless feed.

Design principles:

- Sources before summaries
- Change over volume
- Relevance with visible reasoning

Disconfirming signal:

- The system makes scanning faster but leaves the user less certain about what is true.

**Experiment**

- Multi-source collection
- Semantic clustering and deduplication
- Topic and entity tracking
- Change detection
- AI summaries with source links
- Personal relevance scoring

**Experience**

1. The user opens a daily or weekly frontier scan.
2. Repeated reports are grouped into one signal.
3. Each signal explains what changed and why it matters.
4. Source evidence remains one action away.
5. The user follows a theme over time instead of losing it in a feed.

Defining interaction:

> “What changed since my last visit?” replaces an infinite news list.

**Discovery**

- Deduplication is as valuable as summarization.
- Trust rises when provenance is visible at the exact point of a claim.
- Relevance requires explaining why an item was selected.
- A useful radar must preserve weak signals, not only popular stories.

**Next Unknown**

> Can an AI radar challenge a user's assumptions instead of only learning their existing interests?

Next experiment:

- Add a deliberate “counter-signal” that surfaces credible developments outside the user's usual attention.

Related signal:

- Autonomous Core

#### OH-03 — Voice Chamber / Voice Lab

**Signal**

> As soon as intelligence gains a voice, people assign it age, intent, warmth, confidence, and identity.

Voice is not merely output. It changes the social meaning of the interaction.

**Question**

> What changes when intelligence has a voice?

Supporting tensions:

- Expressive enough to feel present ↔ clear enough not to impersonate a human
- Fast enough for conversation ↔ thoughtful enough to sound intentional

**Hypothesis**

> If voice, timing, interruption, and emotional tone are designed as one interaction system, speaking with AI can feel more natural without pretending the AI is human.

Design principles:

- Latency is part of personality
- Turn-taking must be negotiable
- Synthetic identity should remain legible

Disconfirming signal:

- Greater vocal realism increases discomfort or creates false expectations.

**Experiment**

- Speech-to-speech interaction
- Voice and persona comparison
- Interruption and turn-taking behavior
- Response latency experiments
- Emotional prosody controls
- Visible listening, thinking, and speaking states

**Experience**

1. The user chooses a voice behavior, not only a voice sample.
2. The system shows when it is listening.
3. The user can interrupt naturally.
4. Timing and prosody change with context.
5. The user compares how identical words feel across different vocal identities.

Defining interaction:

> The user interrupts the AI and the conversation recovers without restarting.

**Discovery**

- Timing communicates character before semantic content is understood.
- A stable voice identity creates stronger expectations about memory and behavior.
- Listening-state feedback matters as much as audio quality.
- More human-like is not always more trustworthy.

**Next Unknown**

> Should a personal AI have one stable voice, or a voice that evolves with context and relationship?

Next experiment:

- Compare stable identity against context-adaptive vocal behavior.

Related signal:

- Companion Habitat

#### OH-04 — Emotion Cinema / AI MV Generator

**Signal**

> Many people can feel a story before they can write, film, edit, or direct it.

Generative media can reduce production barriers, but easy output does not automatically create personal expression.

**Question**

> Can AI translate feeling into images and stories?

Supporting tensions:

- Generative surprise ↔ personal authorship
- Speed of creation ↔ emotional specificity

**Hypothesis**

> If the creation flow begins with emotional intent and narrative rhythm rather than visual prompts, non-experts can create music videos that feel more personally authored.

Design principles:

- Emotion before style
- Narrative continuity before image novelty
- The user remains director

Disconfirming signal:

- Outputs look polished but interchangeable or emotionally generic.

**Experiment**

- Emotion and story intake
- Lyric or audio structure analysis
- Scene and shot planning
- Visual continuity system
- Generation, selection, and revision loop
- Music-synchronized assembly

**Experience**

1. The user describes a feeling, memory, or story.
2. The system proposes an emotional arc.
3. The user directs scenes and visual language.
4. AI generates and connects shots.
5. The user revises moments before exporting the final sequence.

Defining interaction:

> The user edits the emotional arc, and the visual plan changes before generation.

**Discovery**

- Prompting is less accessible than choosing between meaningful narrative directions.
- Consistency across shots matters more than isolated image quality.
- Users need authorship checkpoints to avoid feeling that the AI made the work for them.
- Emotion must be translated into pacing, framing, and repetition—not only color.

**Next Unknown**

> How can AI learn a person's visual memory without flattening it into a repeatable style?

Next experiment:

- Use user-selected references and rejection history to shape continuity without copying a fixed aesthetic.

Related signal:

- Voice Chamber

#### OH-05 — Autonomous Core / AI Agent and Skill Exploration

**Signal**

> AI systems are moving from answering questions to using tools, maintaining state, and taking action across time.

The important change is not a more fluent interface. It is the transfer of initiative and operational authority.

**Question**

> When does an assistant become an agent?

Supporting tensions:

- Useful autonomy ↔ accountable control
- Persistent initiative ↔ predictable boundaries

**Hypothesis**

> If capabilities are modular, permissions are legible, and plans remain inspectable, a personal AI can act autonomously without making the user surrender control.

Design principles:

- Authority must be explicit
- Plans must be inspectable
- Skills should be composable and reversible

Disconfirming signal:

- Users cannot predict, stop, or understand consequential actions.

**Experiment**

- Modular skills and tool access
- Planning and execution loop
- Permission boundaries
- Memory and state persistence
- Progress reporting
- Recovery and rollback patterns

**Experience**

1. The user gives an outcome rather than step-by-step commands.
2. The agent proposes a visible plan.
3. Permissions are requested at meaningful boundaries.
4. Skills execute while progress remains inspectable.
5. The user can interrupt, redirect, or review the result.

Defining interaction:

> The agent pauses at a consequential boundary and explains exactly what authority it needs.

**Discovery**

- Capability without legibility feels unsafe.
- Trust depends on predictable boundaries more than anthropomorphic personality.
- A useful skill system needs clear inputs, outputs, and failure behavior.
- Progress communication is part of the product, not operational noise.

**Next Unknown**

> How much initiative should a personal AI take before helpfulness becomes loss of control?

Next experiment:

- Test graduated autonomy levels across reversible and irreversible actions.

Related signal:

- Companion Habitat and Signal Scanner

---

## 6. Field Notes

### 6.1 Field Notes index

The page opens with:

> FIELD NOTES  
> Incomplete thoughts from the edge of the observatory.

Filters:

- All
- Observation
- Build Log
- Question
- Reflection

Optional mission filters:

- Companionship
- Sensemaking
- Voice
- Expression
- Agency

Sort order is reverse chronological. Featured notes may be pinned only when explicitly marked.

### 6.2 Note card

Each card contains:

- Note ID, such as `FN-024`
- Title
- Note type
- Date
- Reading time
- One-sentence abstract
- Linked mission indicators

### 6.3 Note detail

- Editorial reading width of 620–720 px.
- Optional side rail with related missions and notes.
- Real diagrams, screenshots, audio, or video may be embedded.
- Footnotes and sources use normal web links, not simulated terminal syntax.
- The ending asks one unresolved question and offers one related observation.

---

## 7. About Observer

### 7.1 Opening

**Label**

> THE OBSERVER

**Headline**

> I build AI products to understand how intelligence changes everyday life.

**Body**

> I am a software engineer and independent creator exploring companionship, sensemaking, voice, expression, and agency. Instead of predicting the future from a distance, I build experiments that make emerging relationships with AI tangible enough to observe.

### 7.2 Working philosophy

**Build to Understand**

1. Start with a human tension, not a model capability.
2. Build the smallest experience that makes the question real.
3. Observe behavior, failure, and emotional response.
4. Publish the discovery and the next unknown.

### 7.3 Capability framing

Avoid a wall of technologies. Use outcome-oriented groups:

- **AI Product Systems** — memory, agents, retrieval, multimodal workflows
- **Interaction Experiments** — voice, proactive behavior, human–AI boundaries
- **Creative Tools** — generative image, video, music, and narrative systems
- **Independent Building** — product strategy, design, engineering, and iteration

Specific technologies may appear in project pages where they explain a design decision.

### 7.4 Human proof

Use at least one authentic portrait or workspace image. The observatory world must not erase the person who built it.

### 7.5 Contact

**Copy**

> If you are building, researching, or imagining similar futures, open a channel.

Actions:

- Email
- GitHub
- Selected professional/social profile
- Download résumé, only if a maintained résumé exists

---

## 8. Visual System

### 8.1 Art direction

**Direction:** Quiet science fiction, poetic technology, observational precision.

The site should feel like a real scientific instrument designed by someone with emotional sensitivity—not a spaceship dashboard or game HUD.

### 8.2 Color

Base:

- Void: `#050608`
- Deep field: `#091019`
- Surface glass: translucent blue-black
- Primary text: `#F2F4F1`
- Secondary text: cool gray at WCAG-compliant contrast
- Instrument line: desaturated silver-blue

Mission accents:

- Companion Habitat: warm coral
- Signal Scanner: clear cyan
- Voice Chamber: ultraviolet
- Emotion Cinema: amber to restrained magenta
- Autonomous Core: electric chartreuse

Accent colors are used sparingly for signals and state, not as full-page backgrounds.

### 8.3 Typography

Use three roles, not three competing personalities:

1. **Display:** Contemporary grotesk or humanist sans; large, quiet, high legibility.
2. **Body:** Neutral sans optimized for long reading.
3. **Telemetry:** Monospaced face for IDs, timestamps, and system labels only.

Rules:

- Sentence case for human content.
- Uppercase only for short telemetry labels.
- Avoid excessive letter spacing in body copy.
- Minimum body size: 16 px desktop, 16–18 px mobile.

### 8.4 Depth and material

- Use blur only for distant visual layers, never on reading text.
- Glass surfaces require clear edges and sufficient contrast.
- Noise and grain remain below 4% opacity.
- Bloom is limited to mission signals.
- Real project media remains sharp, rectangular, and materially distinct from atmospheric space.

### 8.5 Motion language

Five motion verbs:

- **Breathe** — living core
- **Scan** — Signal Scanner
- **Resonate** — Voice Chamber
- **Sequence** — Emotion Cinema
- **Converge** — Autonomous Core

Motion duration:

- Micro response: 120–220 ms
- UI transition: 240–420 ms
- Spatial transition: 1.2–1.8 s
- Ambient cycle: 4–18 s

Avoid:

- Constant camera drift
- Scroll hijacking
- Rapid glitch effects
- Random object movement
- Text that continuously animates while being read

---

## 9. Visual Asset Requirements

### 9.1 Asset truth rules

- Real product assets prove what exists.
- AI-generated assets establish atmosphere and conceptual transitions.
- Generated imagery must never be presented as a product screenshot.
- Every product page must show real evidence before or alongside speculative imagery.
- Assets require a source label in production metadata: `real`, `generated`, `3d`, `video`, or `audio`.

### 9.2 Real project assets

Collect for each project:

| Asset | Minimum requirement | Preferred format |
|---|---|---|
| Hero proof | One strongest real screenshot at desktop resolution | AVIF/WebP plus original PNG |
| Product flow | 3–5 screens covering primary journey | AVIF/WebP |
| Demo | 20–45 second focused workflow | MP4/WebM |
| Defining interaction | 6–10 second seamless loop | MP4/WebM |
| System explanation | One readable architecture or interaction diagram | SVG or high-resolution PNG |
| Process evidence | Notes, prototypes, prompt structures, timelines, or experiments | PNG/JPEG |
| Failure state | At least one honest edge case or failed direction | Image or video |
| Outcome evidence | Verified qualitative feedback or metrics, if available | Text plus source |

Global real assets:

- Creator portrait: one neutral portrait and one environmental/workspace portrait
- Creator signature or wordmark, if authentic
- Current résumé PDF, only if maintained
- External profile icons from a consistent icon set

### 9.3 AI-generated assets

The following briefs are intended for later image-generation workflows.

#### GEN-01 — Living Core key visual

**Purpose:** Homepage hero and static fallback  
**Aspect ratio:** 1:1 master, with 16:9 and 4:5 safe crops  
**Brief:**

> A quiet, abstract intelligence signal suspended in near-black space; irregular translucent layers, precise luminous filaments, subtle internal memory points, scientific yet emotionally alive, restrained silver-blue light, museum-grade product visualization, vast negative space, no literal brain, no humanoid, no planet, no spaceship, no text, no neon cyberpunk, no lens-flare overload.

#### GEN-02 — Companion Habitat atmosphere

**Purpose:** Conceptual divider and map preview  
**Aspect ratio:** 16:9  
**Brief:**

> A protected field of warm coral memory particles forming a subtle intimate habitat inside deep black-blue space; traces of time and recurring presence, emotionally warm but not romantic cliché, no human figure, no anime character, no bedroom, no heart icon, scientific observation aesthetic.

#### GEN-03 — Signal Scanner atmosphere

**Purpose:** Conceptual divider and map preview  
**Aspect ratio:** 16:9  
**Brief:**

> Thin cyan scanning planes detecting faint information traces in a vast dark field; repeated signals clustering into a single meaningful pattern; high precision, low visual noise, no stock charts, no news logos, no generic data dashboard, no cyberpunk city.

#### GEN-04 — Voice Chamber atmosphere

**Purpose:** Conceptual divider and map preview  
**Aspect ratio:** 16:9  
**Brief:**

> Violet acoustic waveforms folding through a translucent resonant chamber in darkness; visible silence, breath, timing, and interruption; elegant spatial audio visualization, no microphone product shot, no human mouth, no music equalizer cliché.

#### GEN-05 — Emotion Cinema atmosphere

**Purpose:** Conceptual divider and map preview  
**Aspect ratio:** 16:9  
**Brief:**

> Fragments of cinematic frames moving through amber and restrained magenta light, connected by an emotional rhythm; memory becoming visual narrative, poetic and specific, not a film-strip icon, not a collage of faces, no text, no generic AI art explosion.

#### GEN-06 — Autonomous Core atmosphere

**Purpose:** Conceptual divider and map preview  
**Aspect ratio:** 16:9  
**Brief:**

> A dark decision core surrounded by explicit, inspectable electric-chartreuse paths; some routes pause at visible permission boundaries before converging; precise modular system, controlled autonomy, no robot, no circuit-board cliché, no glowing AI brain.

#### GEN-07 — Observatory environmental field

**Purpose:** Wide map background and social preview  
**Aspect ratio:** 21:9 master  
**Brief:**

> Vast near-black observational space containing five faint, distinct signal regions connected to one central living phenomenon; quiet scientific wonder, strong negative space for interface text, premium editorial restraint, no starscape wallpaper, no spacecraft, no planets, no typography.

### 9.4 3D assets

| ID | Asset | Design requirement | Delivery |
|---|---|---|---|
| 3D-01 | Living Core | 3–5 translucent layers, internal points, emissive filaments, graceful silhouette from all angles | Optimized GLB plus high-detail source |
| 3D-02 | Companion Habitat | Nested protective shell and memory points; no literal room | GLB |
| 3D-03 | Signal Scanner | Scanning planes, trace clusters, focal target | GLB |
| 3D-04 | Voice Chamber | Resonant curved surfaces supporting animated wave paths | GLB |
| 3D-05 | Emotion Cinema | Floating frame volumes and sequence path | GLB |
| 3D-06 | Autonomous Core | Modular nodes, permission gates, converging paths | GLB |
| 3D-07 | Observation paths | Reusable curves connecting missions and core | Procedural data plus baked fallback |

Constraints:

- Each mission object must remain identifiable at 96–140 px screen size.
- Transparent layers must render acceptably on mid-range integrated graphics.
- Geometry and textures require separate high, medium, and low detail targets.
- Every object needs a static transparent WebP fallback.
- No visible text is baked into 3D assets.

### 9.5 Video assets

| ID | Video | Duration | Behavior |
|---|---|---|---|
| VID-01 | Homepage core loop fallback | 8–12 s seamless | Muted, ambient, no essential information |
| VID-02–06 | Project hero loops | 6–10 s each | Muted autoplay when visible; poster first |
| VID-07–11 | Project primary demos | 20–45 s each | User-controlled, captioned |
| VID-12 | Observatory overview trailer | 25–40 s | Optional V1 asset, never blocks entry |
| VID-13 | Creator introduction | 30–60 s | Optional, authentic, captioned |

Delivery requirements:

- MP4 H.264 and WebM where beneficial
- 1080p master, responsive derivatives
- Poster image for every video
- Captions or adjacent transcript for spoken content
- No audio-only meaning
- Avoid decorative video backgrounds behind paragraphs

### 9.6 Sound assets

Sound is additive and disabled by default.

| ID | Asset | Length | Purpose |
|---|---|---|---|
| AUD-01 | Observatory ambience | 45–90 s loop | Quiet spatial depth |
| AUD-02 | Entry transition | 1.5 s | Confirms movement into map |
| AUD-03–07 | Five mission signatures | 0.8–2.0 s each | Distinguishes focused missions |
| AUD-08 | Mission open | 0.6–1.0 s | Confirms navigation |
| AUD-09 | Field Note room tone | 30–60 s loop | Optional reading atmosphere |
| AUD-10 | Exit/contact tone | 0.8 s | Gentle closure |

Sound direction:

- Organic-digital, low-volume, wide spatial field
- No alarm beeps, interface clicks on every action, cinematic booms, or continuous high-frequency noise
- Mission signatures must remain recognizable at low volume
- Sound fades on page backgrounding and respects operating-system settings

---

## 10. Content Model

### 10.1 Observation fields

Required content properties:

- `id`
- `slug`
- `missionName`
- `projectName`
- `status`
- `yearStarted`
- `lastUpdated`
- `readingTime`
- `oneLineQuestion`
- `signal`
- `question`
- `tensions`
- `hypothesis`
- `principles`
- `disconfirmingSignal`
- `experimentCapabilities`
- `experimentExclusions`
- `experienceSteps`
- `definingInteraction`
- `failureState`
- `discoveries`
- `evidenceType`
- `nextUnknown`
- `nextExperiment`
- `relatedObservationIds`
- `relatedNoteIds`
- `heroMedia`
- `galleryMedia`
- `demoMedia`
- `accent`
- `soundSignature`

### 10.2 Field Note fields

- `id`
- `slug`
- `title`
- `type`
- `date`
- `updated`
- `abstract`
- `readingTime`
- `body`
- `relatedObservationIds`
- `sources`
- `featured`

### 10.3 Content rules

- English and Chinese versions share IDs and media.
- Missing translations do not silently fall back mid-page; the language control must disclose availability.
- Project status uses a controlled vocabulary:
  - Active Observation
  - Prototype Complete
  - Evolving
  - Observation Closed
- Dates use absolute formats, never “recently.”
- Public metrics require a source and measurement period.
- AI-generated imagery includes accessible alt text describing the concept, not the generation method.

---

## 11. Responsive, Accessibility, and System States

### 11.1 Breakpoint behavior

The implementation may choose exact breakpoints, but must support:

- Compact mobile: 320–389 px
- Standard mobile: 390–767 px
- Tablet: 768–1023 px
- Desktop: 1024–1439 px
- Wide desktop: 1440 px and above

No project content is omitted on smaller screens. Spatial richness may reduce, but information parity remains.

### 11.2 Accessibility requirements

- Target WCAG 2.2 AA.
- All interactive elements are keyboard reachable.
- Focus order follows reading order.
- Focus indicators are always visible.
- Body text and controls meet contrast requirements.
- Mission color is supplemented by ID, label, and shape.
- `prefers-reduced-motion` removes nonessential movement and camera travel.
- Sound is off by default and never required.
- Videos provide captions or transcripts.
- Canvas or WebGL content has a complete semantic HTML equivalent.
- Touch targets are at least 44 × 44 CSS px.
- The site supports browser zoom to 200% without content loss.
- Skip links allow direct access to navigation and main content.

### 11.3 Loading and failure states

#### Slow connection

- HTML content and CTAs render first.
- Show a small, honest progress indicator only for the enhanced spatial layer:

> Calibrating visual field… 62%

- “Continue in Index View” remains available.

#### WebGL unavailable

- Use generated or rendered static assets.
- Preserve mission focus and project navigation in 2D.
- Do not display an error unless the user explicitly opens diagnostics.

#### Video unavailable

- Display the poster and a concise description of the interaction.

#### Audio blocked

- Keep control in Off state.
- Never show a failure toast for autoplay restrictions.

#### Missing content

- Do not publish an empty mission section.
- Collapse optional supporting media cleanly.
- Required narrative sections must pass the content-readiness gate before launch.

#### 404

Copy:

> SIGNAL NOT FOUND  
> This observation may have moved beyond the current map.

Actions:

- Return to Observation Map
- Open Index

---

## 12. Analytics and Evaluation

### 12.1 Event model

Track privacy-conscious, non-content-sensitive events:

- `homepage_view`
- `enter_observatory`
- `open_index`
- `sound_enable`
- `language_change`
- `mission_focus`
- `mission_preview`
- `mission_open`
- `project_section_view`
- `related_mission_open`
- `field_note_open`
- `observer_view`
- `contact_open`
- `reduced_mode_use`
- `spatial_fallback_use`

Do not record:

- Voice input
- Typed personal content
- Email addresses through analytics
- Fine-grained pointer trails
- Inferred identity or emotion

### 12.2 Qualitative evaluation

Before public launch, conduct five first-impression sessions:

1. Show the homepage for 5 seconds.
2. Ask, “What do you think this person does?”
3. Allow 30 seconds of free exploration.
4. Ask, “What are the five things in this space?”
5. Allow one project exploration.
6. Ask, “What was the question, what was built, and what was learned?”

Launch readiness requires:

- Four of five participants can state the thesis approximately after 5 seconds.
- Four of five can enter a project without instruction.
- No participant interprets the site only as a game, fictional studio, or AI-generated art gallery.

---

## 13. Technical Implementation Recommendation

The following defines capability and architecture direction, not implementation code.

### 13.1 Shared technical principles

- Server-render or statically render all textual content.
- Treat the spatial layer as progressive enhancement.
- Load project media and 3D content by route and intent.
- Keep content separate from presentation through a structured content model.
- Preserve real URLs for every page; navigation must work without animation.
- Use route transitions only after the destination content is ready or safely preloaded.
- Provide feature detection for WebGL, reduced motion, data saving, and device performance.
- Do not make a CMS mandatory until publishing frequency justifies it.

### 13.2 MVP — Legible Observatory

**Goal:** Prove the narrative, information architecture, and core visual identity with low interaction risk.

**Experience**

- Homepage with static or lightweight animated Living Core
- Short entry transition
- 2D/2.5D Observation Map
- Five complete project pages using the standardized template
- Field Notes index and note pages
- About Observer
- Index View
- English and Chinese content structure
- Reduced-motion and low-performance modes
- Real screenshots and at least one demo per project

**Suggested direction**

- React-based framework with static generation or server rendering
- Structured local content such as MDX, Markdown, or typed content files
- CSS and lightweight canvas animation for particles and paths
- Standard page routing
- Image optimization and responsive video delivery
- Privacy-conscious analytics

**Explicitly defer**

- Full 3D mission objects
- Spatial audio
- AI guide
- Returning-visitor personalization beyond language preference
- Live external data
- Free camera control

**MVP acceptance**

- All five projects are accessible in two interactions from the homepage.
- Project pages work with JavaScript-disabled content rendering where technically practical.
- No forced intro blocks navigation.
- Homepage meaning remains clear when all atmospheric assets fail.

### 13.3 V1 — Spatial Observatory

**Goal:** Deliver the intended signature experience after the narrative has been validated.

**Adds**

- Real-time 3D Living Core and five optimized mission objects
- Controlled camera transitions
- Mission-specific motion systems
- Explicitly enabled ambient sound and mission signatures
- Visited mission state stored locally
- Returning visitor “Resume Observation”
- In-map real-media previews
- Richer project diagrams and transitions
- Performance-based quality tiers

**Suggested direction**

- WebGL scene layer with a component-based 3D renderer
- Animation timeline system for coordinated route and camera transitions
- Audio manager with user-gesture initialization
- Scene assets delivered as optimized GLB with detail levels
- Visual scene isolated from semantic page structure
- Automated visual regression at defined viewports

**V1 acceptance**

- The interactive scene sustains a smooth target experience on agreed mid-range test devices.
- Index View and static fallback expose identical project access.
- The entry transition never delays access by more than 1.8 seconds.
- Audio remains disabled until explicitly enabled.
- A user can navigate the entire map with keyboard only.

### 13.4 V2 — Living System

**Goal:** Make the observatory genuinely responsive to ongoing work and repeat visits.

**Adds**

- Dynamic “Incoming Signals” area for current experiments
- Project and Field Note publishing pipeline
- Optional AI observatory guide grounded only in published portfolio content
- Personalized observation route based on visitor-selected interests, not inferred identity
- Returning-visitor map evolution
- Live status or verified data modules for selected projects
- Generative observation summaries
- Optional voice-guided tour
- Shareable “Observation Log” summarizing visited missions

**AI guide boundaries**

- It must identify itself as a navigation and interpretation layer.
- It may answer only from published portfolio content and cited project sources.
- It cannot invent project outcomes, availability, or creator opinions.
- It cannot block normal navigation.
- It does not store conversation content by default.

**V2 acceptance**

- Dynamic content never changes the meaning of published case studies without creator review.
- AI answers link to the exact project or note used as evidence.
- The full site remains useful when AI features are unavailable.
- Returning-visitor adaptation is transparent and resettable.

### 13.5 Performance budgets

Target at the 75th percentile on production traffic:

- Largest Contentful Paint: ≤ 2.5 s
- Interaction to Next Paint: ≤ 200 ms
- Cumulative Layout Shift: ≤ 0.1

Additional budgets:

- Homepage text and navigation usable before enhanced scene completion.
- Initial route must not download every project video or 3D object.
- Mission previews load on proximity, focus, or explicit intent.
- All videos have posters and multiple delivery sizes.
- 3D textures use compressed formats and quality tiers.
- Low-performance mode is user-selectable and automatically suggested only when sustained performance is poor.

---

## 14. Launch Content and Asset Readiness

### 14.1 Required before implementation

- Creator display name
- Confirmed contact links
- Complete launch copy for both English and Simplified Chinese
- One real hero screenshot for each project
- One real demonstration or screen sequence for each project
- Verified project status and dates
- Confirmation of which “Discovery” statements are observed versus formally tested
- At least one authentic creator portrait

### 14.2 Required before public launch

- All seven narrative sections complete for five observations
- Alt text for every meaningful image
- Captions or transcripts for spoken video
- Static fallback for every enhanced scene
- Social preview image and metadata for all main routes
- Custom 404 page
- Privacy statement if analytics or AI features are enabled
- Performance, keyboard, screen-reader, reduced-motion, mobile, and fallback review

### 14.3 Publish gate for project claims

Each public discovery must be labeled as one of:

- Verified usage data
- User research finding
- Early qualitative signal
- Creator observation
- Design hypothesis

If evidence is unavailable, the claim must be rewritten as a hypothesis or observation rather than presented as a result.

---

## 15. Acceptance Criteria

The product specification is satisfied when:

1. The homepage communicates creator, thesis, and action within one viewport.
2. The visitor can enter the observatory or direct index without waiting for an intro.
3. The Observation Map exposes all five missions and their questions.
4. All five project pages follow the seven-stage narrative.
5. Every project begins with real evidence and ends with an unresolved question.
6. Field Notes connect ongoing thinking to specific missions.
7. About Observer makes the creator personally and professionally legible.
8. Spatial, sound, video, and AI layers remain optional enhancements.
9. Keyboard, touch, reduced-motion, and fallback routes provide content parity.
10. No fabricated product claims or evidence appear.
11. MVP, V1, and V2 can be implemented as distinct, independently valuable releases.
12. A new observation can be added without redesigning the complete information architecture.

---

## 16. Recommended Build Order

This is sequence guidance only; a separate implementation plan should define tasks.

1. Finalize real project content and evidence.
2. Build the semantic route and content structure.
3. Build Index View and project template first.
4. Build homepage thesis and direct entry.
5. Build the 2D Observation Map.
6. Add Field Notes and About Observer.
7. Validate the 5-second and 30-second comprehension goals.
8. Add richer motion and environmental visual assets.
9. Add 3D and audio only after content and fallback paths pass review.

The portfolio should first become understandable, then memorable, then alive.
