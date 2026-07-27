import { notFound, redirect } from 'next/navigation';

import {
  homepageLocales,
  isHomepageLocale,
  type HomepageLocale,
} from '../../../src/features/homepage/content';

type LocaleIndexPageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export function generateStaticParams(): { locale: HomepageLocale }[] {
  return homepageLocales.map((locale) => ({ locale }));
}

export default async function IndexPage({ params }: LocaleIndexPageProps) {
  const { locale } = await params;

  if (!isHomepageLocale(locale)) {
    notFound();
  }

  redirect(`/${locale}`);
}
