import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { Homepage } from '../../src/features/homepage/Homepage';
import {
  getHomepageContent,
  homepageLocales,
  isHomepageLocale,
  type HomepageLocale,
} from '../../src/features/homepage/content';
import { buildHomepageMetadata } from '../../src/features/homepage/metadata';
import { getHomepagePublicState } from '../../src/features/homepage/publicState';

type LocalePageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams(): { locale: HomepageLocale }[] {
  return homepageLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocalePageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isHomepageLocale(locale)) {
    notFound();
  }

  return buildHomepageMetadata(locale);
}

export default async function LocaleHomePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isHomepageLocale(locale)) {
    notFound();
  }

  return (
    <div data-route-shell="locale-home" lang={locale === 'zh' ? 'zh-CN' : 'en'}>
      <Homepage content={getHomepageContent(locale)} publicState={getHomepagePublicState()} />
    </div>
  );
}
