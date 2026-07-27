import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

import { isHomepageLocale } from '../../src/features/homepage/content';

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isHomepageLocale(locale)) {
    notFound();
  }

  return children;
}
