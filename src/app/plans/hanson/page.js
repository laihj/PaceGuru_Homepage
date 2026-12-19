import paceData from '../../../../public/data/pace.json';
import HansonCalculator from './HansonCalculator';

export default async function HansonPage({ searchParams }) {
  const { lang } = await searchParams;
  const locale = lang === 'zh' ? 'zh' : 'en';

  return <HansonCalculator key={locale} locale={locale} paceData={paceData} />;
}
