import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { EvidenceBoundary } from '../../../src/features/observation-prototype/EvidenceBoundary';
import { ObservationHeader } from '../../../src/features/observation-prototype/ObservationHeader';
import { ObservationNarrative } from '../../../src/features/observation-prototype/ObservationNarrative';
import { PendingResearchStatus } from '../../../src/features/observation-prototype/PendingResearchStatus';
import { getInternalObservationBySlug, isPendingObservation } from '../../../src/content/access';

import styles from '../../../src/features/observation-prototype/ObservationPrototype.module.css';

const companionHabitat = getInternalObservationBySlug('companion-habitat');

export const metadata: Metadata = {
  title: 'OH-01 internal observation prototype',
  description: 'Internal, source-bounded research review for a pending observation.',
  robots: {
    index: false,
    follow: false,
  },
};

export function generateStaticParams() {
  return [{ slug: 'companion-habitat' }];
}

export default async function ObservationPrototypePage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;

  if (
    slug !== 'companion-habitat' ||
    !companionHabitat ||
    companionHabitat.state !== 'pending' ||
    !isPendingObservation(companionHabitat.record) ||
    companionHabitat.record.missionId !== 'OH-01'
  ) {
    notFound();
  }

  return (
    <main
      id="observation-content"
      data-route-shell="internal-observation-prototype"
      className={styles.surface}
    >
      <ObservationHeader title={companionHabitat.record.projectName} />
      <PendingResearchStatus missingMaterials={companionHabitat.record.missingMaterials} />
      <ObservationNarrative />
      <EvidenceBoundary />
    </main>
  );
}
