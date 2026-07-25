export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'zh' }];
}

export default function IndexPage() {
  return <main data-route-shell="locale-index" />;
}
