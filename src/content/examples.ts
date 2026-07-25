import type { ContentRegistry, PendingObservation } from './schema';

const missingPublicMaterials = [
  'Bilingual narrative sections',
  'Project description and core question',
  'Real hero asset with rights clearance',
  'Real evidence asset with rights clearance',
  'Related published Observation or Field Note',
  'Publication review',
];

const companionHabitatMissingMaterials = [
  'Signal section — authored English and Simplified Chinese source material',
  'Question section — authored English and Simplified Chinese source material',
  'Hypothesis section — authored English and Simplified Chinese source material',
  'Experiment section — authored English and Simplified Chinese source material',
  'Experience section — authored English and Simplified Chinese source material',
  'Discovery section — authored English and Simplified Chinese source material',
  'Next Unknown section — authored English and Simplified Chinese source material',
  'Project description and core question — authored English and Simplified Chinese source material',
  'Technical explanation — implementation details supplied and approved for public disclosure',
  'Current limitations and unresolved questions — source material supplied and approved for public disclosure',
  'Real hero and evidence assets — source files, provenance, rights clearance, public-use status, and accessibility descriptions',
  'Publication review — publication status, date, technical tags, related links, and claim review',
];

const signalScannerMissingMaterials = [
  'Attributable repository, README, and development documentation',
  'Verified input data sources and collection boundaries',
  'Verified processing workflow and technical explanation',
  'Real output, screenshot, report, or code evidence with public-use approval',
  'Owner-approved bilingual narrative, limitations, and unresolved questions',
  'Real hero and evidence assets: source files, provenance, rights clearance, public-use status, and accessibility descriptions',
  'Publication review: project status, date, technical tags, related links, and claim review',
];

export const pendingObservations: PendingObservation[] = [
  {
    readiness: 'pending',
    missionId: 'OH-01',
    slug: 'companion-habitat',
    projectName: 'Companion Habitat / Desktop Girlfriend',
    localizedNarrativeAvailable: false,
    missingMaterials: companionHabitatMissingMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-02',
    slug: 'signal-scanner',
    projectName: 'Signal Scanner / AI Frontier Radar',
    localizedNarrativeAvailable: false,
    missingMaterials: signalScannerMissingMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-03',
    slug: 'voice-chamber',
    projectName: 'Voice Chamber / Voice Lab',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-04',
    slug: 'emotion-cinema',
    projectName: 'Emotion Cinema / AI MV Generator',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-05',
    slug: 'autonomous-core',
    projectName: 'Autonomous Core / AI Agent / Skill',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
];

export const contentRegistry: ContentRegistry = {
  observations: pendingObservations,
  fieldNotes: [],
  assets: [],
};
