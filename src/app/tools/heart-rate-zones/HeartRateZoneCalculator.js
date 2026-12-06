'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { calculateHeartRateZones, estimateMaxHeartRate } from '../../../lib/heart-rate-zones';
import { getToolCopy, toolPath, TOOL_SLUGS } from '../../../lib/tools-seo';
import { getAppStoreUrl } from '../../../lib/app-store';
import { SUPPORTED_LOCALES, LOCALE_NAMES } from '../../../lib/i18n';
import styles from '../tools.module.css';

const DEFAULT_MAX_HR = '184';
const DEFAULT_REST_HR = '46';

export default function HeartRateZoneCalculator({ locale = 'en' }) {
  const copy = getToolCopy(TOOL_SLUGS.hr, locale);
  const [method, setMethod] = useState('karvonen');
  const [maxInput, setMaxInput] = useState(DEFAULT_MAX_HR);
  const [restInput, setRestInput] = useState(DEFAULT_REST_HR);
  const [ageInput, setAgeInput] = useState('');
  const [copied, setCopied] = useState(false);

  const parsedMax = maxInput === '' ? NaN : Number(maxInput);
  const parsedRest = restInput === '' ? NaN : Number(restInput);

  const result = useMemo(
    () =>
      calculateHeartRateZones({
        maxHr: parsedMax,
        restHr: parsedRest,
        method,
      }),
    [parsedMax, parsedRest, method],
  );

  const estimated = useMemo(() => {
    if (ageInput === '') return null;
    return estimateMaxHeartRate(Number(ageInput));
  }, [ageInput]);

  function handleNumericChange(setter, value) {
    if (!/^\d{0,3}$/.test(value)) return;
    setter(value);
  }

  function resetExample() {
    setMethod('karvonen');
    setMaxInput(DEFAULT_MAX_HR);
    setRestInput(DEFAULT_REST_HR);
    setAgeInput('');
  }

  async function handleCopy() {
    if (!result || typeof navigator === 'undefined' || !navigator.clipboard) return;
    const lines = [
      `${copy.appName} (${method === 'karvonen' ? copy.methodKarvonen : copy.methodMhr})`,
      `Max HR: ${result.maxHr} BPM${result.restHr ? ` | Rest HR: ${result.restHr} BPM` : ''}`,
      ...result.zones.map(
        (z) => `${copy.zones[z.id].name}: ${z.minBpm}–${z.maxBpm} BPM (${Math.round(z.minPct * 100)}–${Math.round(z.maxPct * 100)}%)`,
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  const z1 = result?.zones[0];
  const z3 = result?.zones[2];

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={`${styles.header} ${styles.noPrint}`}>
          <Link className={styles.brand} href={`/${locale}`}>
            <span className={styles.brandMark}>P</span>
            <span>PaceGuru</span>
          </Link>
          <div className={styles.headerTools}>
            <nav className={styles.languageNav} aria-label="Language">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={toolPath(TOOL_SLUGS.hr, loc)}
                  className={loc === locale ? styles.localeLinkActive : styles.localeLink}
                  lang={loc}
                >
                  {LOCALE_NAMES[loc]}
                </Link>
              ))}
            </nav>
            <Link className={styles.siblingLink} href={toolPath(TOOL_SLUGS.splits, locale)}>
              {copy.siblingLabel}
            </Link>
          </div>
        </header>

        <section className={styles.hero}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroDescription}</p>
        </section>

        <section className={`${styles.calculator} ${styles.noPrint}`} aria-labelledby="hr-calc-heading">
          <div className={styles.inputPanel}>
            <div className={styles.panelHeading}>
              <p className={styles.step}>01</p>
              <h2 id="hr-calc-heading">{copy.stepOne}</h2>
              <p>{copy.stepOneDesc}</p>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>{copy.methodLabel}</span>
              <div className={styles.segmented}>
                <button
                  type="button"
                  className={`${styles.chipButton} ${method === 'karvonen' ? styles.chipButtonActive : ''}`}
                  aria-pressed={method === 'karvonen'}
                  onClick={() => setMethod('karvonen')}
                >
                  {copy.methodKarvonen}
                </button>
                <button
                  type="button"
                  className={`${styles.chipButton} ${method === 'mhr' ? styles.chipButtonActive : ''}`}
                  aria-pressed={method === 'mhr'}
                  onClick={() => setMethod('mhr')}
                >
                  {copy.methodMhr}
                </button>
              </div>
            </div>

            <div className={`${styles.fieldGroup} ${styles.twoColInputs}`}>
              <div>
                <label className={styles.fieldLabel} htmlFor="max-hr-input">
                  {copy.maxHrLabel}
                </label>
                <div className={styles.underlineInputWrap}>
                  <input
                    id="max-hr-input"
                    inputMode="numeric"
                    value={maxInput}
                    onChange={(e) => handleNumericChange(setMaxInput, e.target.value)}
                  />
                  <span>BPM</span>
                </div>
              </div>
              {method === 'karvonen' && (
                <div>
                  <label className={styles.fieldLabel} htmlFor="rest-hr-input">
                    {copy.restHrLabel}
                  </label>
                  <div className={styles.underlineInputWrap}>
                    <input
                      id="rest-hr-input"
                      inputMode="numeric"
                      value={restInput}
                      onChange={(e) => handleNumericChange(setRestInput, e.target.value)}
                    />
                    <span>BPM</span>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.fieldGroup}>
              <label className={styles.fieldLabel} htmlFor="age-est-input">
                {copy.ageLabel}
              </label>
              <div className={styles.ageRow}>
                <input
                  id="age-est-input"
                  className={styles.ageInput}
                  inputMode="numeric"
                  placeholder={copy.agePlaceholder}
                  value={ageInput}
                  onChange={(e) => handleNumericChange(setAgeInput, e.target.value)}
                />
                {estimated && (
                  <>
                    <button
                      type="button"
                      className={styles.smallActionBtn}
                      onClick={() => setMaxInput(String(estimated.tanaka))}
                    >
                      {copy.applyTanaka} → {estimated.tanaka}
                    </button>
                    <button
                      type="button"
                      className={styles.smallActionBtn}
                      onClick={() => setMaxInput(String(estimated.fox))}
                    >
                      {copy.applyFox} → {estimated.fox}
                    </button>
                  </>
                )}
              </div>
            </div>

            <button type="button" className={styles.resetButton} onClick={resetExample}>
              {copy.resetBtn}
            </button>
          </div>

          <div className={styles.resultPanel} aria-live="polite">
            <p className={styles.step}>{copy.summaryStep}</p>
            {!result ? (
              <div className={styles.emptyResult}>
                <h2>{copy.invalidTitle}</h2>
                <p>{copy.invalidDesc}</p>
              </div>
            ) : (
              <>
                <p className={styles.resultLabel}>
                  {method === 'karvonen' ? copy.reserveLabel : copy.maxHrLabel}
                </p>
                <p className={styles.heroMetricValue}>
                  {method === 'karvonen' ? `${result.reserve}` : `${result.maxHr}`}
                  <span style={{ fontSize: '0.36em', marginLeft: 8, letterSpacing: 0 }}>BPM</span>
                </p>
                <p className={styles.resultCaption}>
                  {method === 'karvonen'
                    ? `${result.maxHr} Max − ${result.restHr} Rest`
                    : `${copy.methodMhr}`}
                </p>
                <div className={styles.resultRule} />
                <div className={styles.statGrid}>
                  <div>
                    <p className={styles.statItemLabel}>{copy.aerobicCapLabel}</p>
                    <p className={styles.statItemValue}>
                      {z1.minBpm}–{z1.maxBpm}
                    </p>
                  </div>
                  <div>
                    <p className={styles.statItemLabel}>{copy.thresholdLabel}</p>
                    <p className={styles.statItemValue}>
                      {z3.minBpm}–{z3.maxBpm}
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {result && (
          <section className={styles.tableSection} aria-labelledby="hr-table-heading">
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>{copy.summaryStep}</p>
                <h2 id="hr-table-heading">{copy.tableTitle}</h2>
              </div>
              <p>{copy.tableDesc}</p>
            </div>

            <div className={`${styles.tableActions} ${styles.noPrint}`}>
              <button type="button" className={styles.actionBtn} onClick={handleCopy}>
                {copied ? copy.copiedBtn : copy.copyBtn}
              </button>
            </div>

            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>{copy.colZone}</th>
                  <th className={styles.numCol}>{copy.colPct}</th>
                  <th className={styles.numCol}>{copy.colBpm}</th>
                  <th>{copy.colUse}</th>
                </tr>
              </thead>
              <tbody>
                {result.zones.map((zone) => {
                  const zoneText = copy.zones[zone.id];
                  return (
                    <tr key={zone.id}>
                      <td>
                        <span className={styles.zoneBadge}>
                          <span className={styles.zoneSwatch} style={{ backgroundColor: zone.color }} />
                          {zoneText.name}
                        </span>
                      </td>
                      <td className={styles.numCol}>
                        {Math.round(zone.minPct * 100)}–{Math.round(zone.maxPct * 100)}%
                      </td>
                      <td className={styles.numCol}>
                        <strong>
                          {zone.minBpm}–{zone.maxBpm}
                        </strong>
                      </td>
                      <td>{zoneText.use}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        <section className={`${styles.appCta} ${styles.noPrint}`} aria-label={copy.appCtaTitle}>
          <div className={styles.appCtaText}>
            <p className={styles.eyebrow}>{copy.appCtaEyebrow}</p>
            <h2>{copy.appCtaTitle}</h2>
            <p>{copy.appCtaDescription}</p>
          </div>
          <a
            className={styles.appCtaButton}
            href={getAppStoreUrl({ locale, placement: 'hr-zones-tool' })}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.appCtaButton}
          </a>
        </section>

        <section className={styles.guide}>
          <p className={styles.eyebrow}>{copy.guideEyebrow}</p>
          <h2>{copy.guideTitle}</h2>
          {copy.guideParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </section>

        <section className={styles.faqSection} aria-labelledby="hr-faq-heading">
          <p className={styles.eyebrow}>{copy.faqEyebrow}</p>
          <h2 id="hr-faq-heading">{copy.faqTitle}</h2>
          <div className={styles.faqGrid}>
            {copy.faqs.map((faq) => (
              <article key={faq.q} className={styles.faqCard}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.relatedBox} ${styles.noPrint}`}>
          <h3>{copy.relatedTitle}</h3>
          <div className={styles.relatedLinks}>
            {copy.relatedLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label} →
              </a>
            ))}
          </div>
        </section>

        <footer className={`${styles.footer} ${styles.noPrint}`}>
          <p>{copy.footerNote}</p>
          <Link href={`/${locale}`}>{copy.footerHome}</Link>
        </footer>
      </div>
    </main>
  );
}
