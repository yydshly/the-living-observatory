import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getPublicFieldNoteBySlug, getPublicFieldNotes } from '../../../src/content/access';
import { getPublicFieldNoteMetadata } from '../../../src/content/public-metadata';
import { PublicFieldNotePage } from '../../../src/features/public-content/PublicFieldNotePage';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return getPublicFieldNotes().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>): Promise<Metadata> {
  const { slug } = await params;
  const metadata = getPublicFieldNoteMetadata(slug);

  if (!metadata) {
    notFound();
  }

  return {
    ...metadata,
    alternates: {
      canonical: `/field-notes/${slug}`,
    },
  };
}

export default async function FieldNotePage({
  params,
}: Readonly<{ params: Promise<{ slug: string }> }>) {
  const { slug } = await params;
  const note = getPublicFieldNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return <PublicFieldNotePage note={note} />;
}
