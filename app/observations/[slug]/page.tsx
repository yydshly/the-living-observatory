import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { EvidenceBoundary } from '../../../src/features/observation-prototype/EvidenceBoundary';
import { ObservationHeader } from '../../../src/features/observation-prototype/ObservationHeader';
import { ObservationNarrative } from '../../../src/features/observation-prototype/ObservationNarrative';
import { PendingResearchStatus } from '../../../src/features/observation-prototype/PendingResearchStatus';
import { PublicObservationPage } from '../../../src/features/public-content/PublicObservationPage';
import { getPublicObservationBySlug, getPublicObservations } from '../../../src/content/access';
import { getPublicObservationMetadata } from '../../../src/content/public-metadata';

import styles from '../../../src/features/observation-prototype/ObservationPrototype.module.css';

const companionHabitat = {
  projectName: 'Companion Habitat / Desktop Girlfriend',
  missingMaterials: [
    'Publication review — owner confirmation is still required for this internal prototype.',
  ],
};

const internalMetadata: Metadata = {
  title: 'OH-01 internal observation prototype',
  description: 'Internal, source-bounded research review for a pending observation.',
  robots: {
    index: false,
    follow: false,
  },
};

export function generateStaticParams() {
  return [...getPublicObservations().map(({ slug }) => ({ slug })), { slug: 'companion-habitat' }];
}

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>): Promise<Metadata> {
  const { slug } = await params;
  const publicMetadata = getPublicObservationMetadata(slug);

  if (publicMetadata) {
    return {
      ...publicMetadata,
      alternates: {
        canonical: `/observations/${slug}`,
      },
    };
  }

  if (slug === 'companion-habitat') {
    return internalMetadata;
  }

  notFound();
}

export default async function ObservationPrototypePage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const observation = getPublicObservationBySlug(slug);

  if (observation) {
    return <PublicObservationPage observation={observation} />;
  }

  if (slug !== 'companion-habitat') {
    notFound();
  }

  return (
    <main
      id="observation-content"
      data-route-shell="internal-observation-prototype"
      className={styles.surface}
    >
      <ObservationHeader title={companionHabitat.projectName} />
      <PendingResearchStatus missingMaterials={companionHabitat.missingMaterials} />
      <ObservationNarrative />
      <EvidenceBoundary />
    </main>
  );
}
