import { notFound } from 'next/navigation';
import Daniels2QCalculator from '../Daniels2QCalculator';
import { SUPPORTED_LOCALES, isSupportedLocale } from '../../../../lib/i18n';
import { getDaniels2QJsonLd, getDaniels2QMetadata } from '../../../../lib/daniels-2q-seo';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return getDaniels2QMetadata(locale);
}

export default async function Daniels2QPage({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const schemas = getDaniels2QJsonLd(locale);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Daniels2QCalculator locale={locale} />
    </>
  );
}
