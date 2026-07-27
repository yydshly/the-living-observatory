import type { Metadata } from 'next';

import { ObservationIndexPage } from '../../src/features/observation-index/ObservationIndexPage';

export const metadata: Metadata = {
  title: 'Internal Observation Registry',
  description: 'Internal status-first registry for pending Observation research records.',
  robots: 'noindex,nofollow',
};

export default function ObservationsPage() {
  return <ObservationIndexPage />;
}
