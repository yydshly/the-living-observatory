import type { ResearchStage } from '../../components/ui/ResearchSection';

export type ObservationNarrativeSection = {
  stage: ResearchStage;
  label: string;
  claimType: 'Confirmed' | 'Partial' | 'Hypothesis' | 'Not verified';
  evidenceBoundary: string;
  narrative: string;
};

export const observationNarrative: ObservationNarrativeSection[] = [
  {
    stage: 'signal',
    label: 'Signal',
    claimType: 'Confirmed',
    evidenceBoundary: 'CH-E-001, CH-E-002, CH-E-003',
    narrative:
      'A documented local character-asset workflow covers structured requests, immutable versions, Blender previews, explicit confirmation, VRM export, and Unity validation. Its browser boundary is local only; it does not establish a released desktop-companion experience.',
  },
  {
    stage: 'question',
    label: 'Question',
    claimType: 'Hypothesis',
    evidenceBoundary: 'Approved Design Specification, §5.4, OH-01 framing; CH-E-003',
    narrative:
      'Can AI become a relationship that persists? This is a research question about relational continuity, not a statement that companionship exists or that the local workflow establishes it.',
  },
  {
    stage: 'hypothesis',
    label: 'Hypothesis',
    claimType: 'Hypothesis',
    evidenceBoundary: 'CH-E-001, CH-E-008; process controls only',
    narrative:
      'A controlled asset workflow may contribute to future companionship research. It does not demonstrate companionship, relational continuity, or user value.',
  },
  {
    stage: 'experiment',
    label: 'Experiment',
    claimType: 'Confirmed',
    evidenceBoundary: 'CH-E-001, CH-E-002, CH-E-003, CH-E-008',
    narrative:
      'The documented experiment is a local character-asset pipeline, not an interactive companion product. It requires provenance, licensing, technical review, human review, and an owner decision before acceptance.',
  },
  {
    stage: 'experience',
    label: 'Experience',
    claimType: 'Not verified',
    evidenceBoundary: 'Claim matrix; CH-E-003 documents only a local interface boundary',
    narrative:
      'There is no publicly supportable experience narrative. The audited material does not show interaction, dialogue, memory, emotion, initiative, or user responses, so none can be represented here.',
  },
  {
    stage: 'discovery',
    label: 'Discovery',
    claimType: 'Partial',
    evidenceBoundary: 'CH-E-004, CH-E-005, CH-E-006, CH-E-007, CH-E-008',
    narrative:
      'The local audit records two character versions awaiting confirmation, one local succeeded record with validation files and previews, and a separate visual experiment marked for revision. These limited observations do not demonstrate asset quality, public release, rights clearance, or a product outcome.',
  },
  {
    stage: 'nextUnknown',
    label: 'Next unknown',
    claimType: 'Hypothesis',
    evidenceBoundary: 'CH-E-008; unresolved evidence-map questions',
    narrative:
      'The next unknown is whether an approved, publicly describable scope connects the present asset workflow to a desktop-companion experience. Until verifiable materials exist, provenance, licensing, technical review, human review, and owner-decision gates remain.',
  },
];

export const evidenceBoundaries = [
  {
    category: 'Confirmed',
    summary:
      'Local audit facts about the documented workflow, local-only interface boundary, and required review gates. They are not public product proof.',
  },
  {
    category: 'Partial',
    summary:
      'Local preview and validation artifacts, including reference-only generated material, remain unreleased and without public authorization.',
  },
  {
    category: 'Hypothesis',
    summary:
      'A research proposition that a controlled asset workflow may support future companionship research; it is not a delivered capability or outcome.',
  },
  {
    category: 'Not verified',
    summary:
      'A public Companion Habitat experience and claims about dialogue, memory, emotion, initiative, user value, adoption, or commercial results cannot be represented as an experience.',
  },
] as const;
