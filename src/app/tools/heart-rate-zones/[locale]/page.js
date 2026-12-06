import { notFound } from 'next/navigation';
import HeartRateZoneCalculator from '../HeartRateZoneCalculator';
import { SUPPORTED_LOCALES, isSupportedLocale } from '../../../../lib/i18n';
import { TOOL_SLUGS, getToolJsonLd, getToolMetadata } from '../../../../lib/tools-seo';

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) return {};
  return getToolMetadata(TOOL_SLUGS.hr, locale);
}

export default async function HeartRateZonesPage({ params }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const schemas = getToolJsonLd(TOOL_SLUGS.hr, locale);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <HeartRateZoneCalculator locale={locale} />
    </>
  );
}
