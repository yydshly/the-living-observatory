export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'zh' }];
}

export default function LocaleHomePage() {
  return <main data-route-shell="locale-home" />;
}
