import type { MetadataRoute } from 'next';

import { getPublicFieldNotes, getPublicObservations } from '../src/content/access';
import type { FieldNote, Observation } from '../src/content/schema';

export const dynamic = 'force-static';

export function buildSitemapEntries(
  publicObservations: Observation[] = getPublicObservations(),
  publicFieldNotes: FieldNote[] = getPublicFieldNotes(),
): MetadataRoute.Sitemap {
  return [
    { url: '/' },
    { url: '/en' },
    { url: '/zh' },
    ...publicObservations.map((observation) => ({ url: `/observations/${observation.slug}` })),
    ...publicFieldNotes.map((fieldNote) => ({ url: `/field-notes/${fieldNote.slug}` })),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries();
}
