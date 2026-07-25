import type { ContentRegistry, PendingObservation } from './schema';

const missingPublicMaterials = [
  'Bilingual narrative sections',
  'Project description and core question',
  'Real hero asset with rights clearance',
  'Real evidence asset with rights clearance',
  'Related published Observation or Field Note',
  'Publication review',
];

export const pendingObservations: PendingObservation[] = [
  {
    readiness: 'pending',
    missionId: 'OH-01',
    slug: 'companion-habitat',
    projectName: 'Companion Habitat / Desktop Girlfriend',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
  },
  {
    readiness: 'pending',
    missionId: 'OH-02',
    slug: 'signal-scanner',
    projectName: 'Signal Scanner / AI Frontier Radar',
    localizedNarrativeAvailable: false,
    missingMaterials: missingPublicMaterials,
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
