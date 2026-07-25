import type { MetadataRoute } from 'next';

import { createContentAccess } from '../src/content/access';
import { contentRegistry } from '../src/content/examples';
import type { ContentRegistry } from '../src/content/schema';

export const dynamic = 'force-static';

export function buildSitemapEntries(
  registry: ContentRegistry = contentRegistry,
): MetadataRoute.Sitemap {
  return [
    { url: '/' },
    { url: '/en' },
    { url: '/zh' },
    ...createContentAccess(registry)
      .getPublicObservations()
      .map((observation) => ({ url: `/observations/${observation.slug}` })),
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  return buildSitemapEntries();
}
