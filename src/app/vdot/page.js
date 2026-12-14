import VdotCalculator from './VdotCalculator';
import { DEFAULT_VDOT_LOCALE } from '../../lib/vdot-i18n';
import { getVdotMetadata, getVdotSchemas } from '../../lib/vdot-seo';

export const metadata = getVdotMetadata(DEFAULT_VDOT_LOCALE);

export default function VdotPage() {
  const schemas = getVdotSchemas(DEFAULT_VDOT_LOCALE);
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <VdotCalculator locale={DEFAULT_VDOT_LOCALE} />
    </>
  );
}
