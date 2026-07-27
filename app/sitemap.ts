import type { MetadataRoute } from 'next';

import { getPublicObservations } from '../src/content/access';
import type { Observation } from '../src/content/schema';

export const dynamic = 'force-static';

export function buildSitemapEntries(
  publicObservations: Observation[] = getPublicObservations(),
): MetadataRoute.Sitemap {
  return [
    { url: '/' },
    { url: '/en' },
    { url: '/zh' },
    ...publicObservations.map((observation) => ({ url: `/observations/${observation.slug}` })),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries();
}
