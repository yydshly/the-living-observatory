import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'zh') {
    notFound();
  }

  return children;
}
