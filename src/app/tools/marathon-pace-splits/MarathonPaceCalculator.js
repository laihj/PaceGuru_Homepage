'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PACING_STRATEGIES,
  RACE_PRESETS,
  calculatePaceSplits,
  formatClock,
  formatPaceSeconds,
  getMarathonPaceChart,
} from '../../../lib/pace-splits';
import { getToolCopy, toolPath, TOOL_SLUGS } from '../../../lib/tools-seo';
import { getAppStoreUrl } from '../../../lib/app-store';
import { SUPPORTED_LOCALES, LOCALE_NAMES } from '../../../lib/i18n';
import styles from '../tools.module.css';
import bandStyles from './paceBand.module.css';

function splitSecondsToClockInputs(totalSeconds) {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return { hours: String(h), minutes: String(m), seconds: String(s) };
}

export default function MarathonPaceCalculator({ locale = 'en' }) {
  const copy = getToolCopy(TOOL_SLUGS.splits, locale);
  const [raceKey, setRaceKey] = useState('marathon');
  const [unit, setUnit] = useState(locale === 'en' ? 'mi' : 'km');
  const [strategy, setStrategy] = useState('even');
  const [time, setTime] = useState(() => splitSecondsToClockInputs(RACE_PRESETS.marathon.defaultSeconds));
  const [copied, setCopied] = useState(false);

  const preset = RACE_PRESETS[raceKey];

  const h = time.hours === '' ? NaN : Number(time.hours);
  const m = time.minutes === '' ? NaN : Number(time.minutes);
  const s = time.seconds === '' ? NaN : Number(time.seconds);
  const isValidClock =
    Number.isInteger(h) &&
    Number.isInteger(m) &&
    Number.isInteger(s) &&
    h >= 0 &&
    m >= 0 &&
    m < 60 &&
    s >= 0 &&
    s < 60;
  const totalSeconds = isValidClock ? h * 3600 + m * 60 + s : NaN;

  const result = useMemo(
    () =>
      calculatePaceSplits({
        raceKey,
        totalSeconds,
        unit,
        strategy,
      }),
    [raceKey, totalSeconds, unit, strategy],
  );

  function selectRace(nextRaceKey) {
    setRaceKey(nextRaceKey);
    setTime(splitSecondsToClockInputs(RACE_PRESETS[nextRaceKey].defaultSeconds));
  }

  function updateTimePart(part, val) {
    if (!/^\d{0,2}$/.test(val)) return;
    setTime((curr) => ({ ...curr, [part]: val }));
  }

  async function handleCopy() {
    if (!result || typeof navigator === 'undefined' || !navigator.clipboard) return;
    const unitLabel = unit === 'km' ? 'km' : 'mi';
    const lines = [
      `${copy.raceLabels[raceKey]} — ${formatClock(result.totalSeconds)} (${copy.strategies[strategy]})`,
      `${copy.avgPaceLabel}: ${formatPaceSeconds(unit === 'km' ? result.avgPaceKm : result.avgPaceMi)}/${unitLabel}`,
      '',
      ...result.splits.map((row) => {
        const distLabel = row.isPartial ? row.endDist.toFixed(2) : String(row.index);
        return `${distLabel} ${unitLabel} | ${formatPaceSeconds(row.paceSeconds)}/${unitLabel} | ${formatClock(row.cumulativeSeconds)}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  }

  const primaryPace = result ? (unit === 'km' ? result.avgPaceKm : result.avgPaceMi) : 0;
  const altPace = result ? (unit === 'km' ? result.avgPaceMi : result.avgPaceKm) : 0;
  const unitName = unit === 'km' ? 'km' : 'mi';
  const unitSuffix = unit === 'km' ? '/km' : '/mi';
  const altSuffix = unit === 'km' ? '/mi' : '/km';
  const marathonChart = useMemo(() => getMarathonPaceChart(), []);

  const isDoubleBand = Boolean(result && result.splits.length > 27);
  const isDenseBand = Boolean(result && !isDoubleBand && result.splits.length > 22);
  const bandSplitMid = result ? Math.ceil(result.splits.length / 2) : 0;

  function renderBandRow(row, isFinish) {
    const isMilestone = !row.isPartial && row.index % 5 === 0;
    const distLabel = row.isPartial ? row.endDist.toFixed(1) : String(row.index);
    const rowClasses = [
      bandStyles.bandRow,
      isDoubleBand ? bandStyles.bandRowDouble : isDenseBand ? bandStyles.bandRowDense : '',
      isFinish ? bandStyles.bandRowFinish : isMilestone ? bandStyles.bandRowMilestone : '',
    ]
      .filter(Boolean)
      .join(' ');
    return (
      <div key={row.index} className={rowClasses}>
        <span className={bandStyles.bandDist}>{distLabel}</span>
        <span className={bandStyles.bandTime}>{formatClock(row.cumulativeSeconds)}</span>
      </div>
    );
  }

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
                  href={toolPath(TOOL_SLUGS.splits, loc)}
                  className={loc === locale ? styles.localeLinkActive : styles.localeLink}
                  lang={loc}
                >
                  {LOCALE_NAMES[loc]}
                </Link>
              ))}
            </nav>
            <Link className={styles.siblingLink} href={toolPath(TOOL_SLUGS.hr, locale)}>
              {copy.siblingLabel}
            </Link>
          </div>
        </header>

        <section className={`${styles.hero} ${styles.noPrint}`}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroDescription}</p>
        </section>

        <section className={`${styles.calculator} ${styles.noPrint}`} aria-labelledby="splits-calc-heading">
          <div className={styles.inputPanel}>
            <div className={styles.panelHeading}>
              <p className={styles.step}>01</p>
              <h2 id="splits-calc-heading">{copy.stepOne}</h2>
              <p>{copy.stepOneDesc}</p>
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.segmentedFour}>
                {Object.keys(RACE_PRESETS).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`${styles.chipButton} ${raceKey === key ? styles.chipButtonActive : ''}`}
                    aria-pressed={raceKey === key}
                    onClick={() => selectRace(key)}
                  >
                    {copy.raceLabels[key]}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>{copy.quickGoalsLabel}</span>
              <div className={styles.quickRow}>
                {preset.quickGoals.map((goalSec) => (
                  <button
                    key={goalSec}
                    type="button"
                    className={`${styles.quickChip} ${totalSeconds === goalSec ? styles.quickChipActive : ''}`}
                    onClick={() => setTime(splitSecondsToClockInputs(goalSec))}
                  >
                    {formatClock(goalSec)}
                  </button>
                ))}
              </div>
            </div>

            <fieldset className={styles.fieldGroup} style={{ border: 0, padding: 0 }}>
              <legend className={styles.fieldLabel}>{copy.finishTimeLegend}</legend>
              <div className={styles.threeColInputs}>
                <label className={styles.underlineInputWrap}>
                  <input
                    aria-label={copy.hours}
                    inputMode="numeric"
                    value={time.hours}
                    onChange={(e) => updateTimePart('hours', e.target.value)}
                  />
                  <span>{copy.hours}</span>
                </label>
                <label className={styles.underlineInputWrap}>
                  <input
                    aria-label={copy.minutes}
                    inputMode="numeric"
                    value={time.minutes}
                    onChange={(e) => updateTimePart('minutes', e.target.value)}
                  />
                  <span>{copy.minutes}</span>
                </label>
                <label className={styles.underlineInputWrap}>
                  <input
                    aria-label={copy.seconds}
                    inputMode="numeric"
                    value={time.seconds}
                    onChange={(e) => updateTimePart('seconds', e.target.value)}
                  />
                  <span>{copy.seconds}</span>
                </label>
              </div>
            </fieldset>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>{copy.unitLabel}</span>
              <div className={styles.segmented}>
                <button
                  type="button"
                  className={`${styles.chipButton} ${unit === 'km' ? styles.chipButtonActive : ''}`}
                  aria-pressed={unit === 'km'}
                  onClick={() => setUnit('km')}
                >
                  {copy.unitKm}
                </button>
                <button
                  type="button"
                  className={`${styles.chipButton} ${unit === 'mi' ? styles.chipButtonActive : ''}`}
                  aria-pressed={unit === 'mi'}
                  onClick={() => setUnit('mi')}
                >
                  {copy.unitMi}
                </button>
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.fieldLabel}>{copy.strategyLabel}</span>
              <div className={styles.segmentedThree}>
                {Object.keys(PACING_STRATEGIES).map((stratKey) => (
                  <button
                    key={stratKey}
                    type="button"
                    className={`${styles.chipButton} ${strategy === stratKey ? styles.chipButtonActive : ''}`}
                    aria-pressed={strategy === stratKey}
                    onClick={() => setStrategy(stratKey)}
                  >
                    {copy.strategies[stratKey]}
                  </button>
                ))}
              </div>
            </div>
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
                <p className={styles.resultLabel}>{copy.avgPaceLabel}</p>
                <p className={styles.heroMetricValue}>
                  {formatPaceSeconds(primaryPace)}
                  <span style={{ fontSize: '0.38em', marginLeft: 4, letterSpacing: 0 }}>{unitSuffix}</span>
                </p>
                <p className={styles.resultCaption}>
                  {copy.altPaceLabel}: {formatPaceSeconds(altPace)}
                  {altSuffix} · {result.speedKmh.toFixed(1)} km/h
                </p>
                <div className={styles.resultRule} />
                <div className={styles.statGrid}>
                  <div>
                    <p className={styles.statItemLabel}>{copy.firstHalfLabel}</p>
                    <p className={styles.statItemValue}>{formatClock(result.firstHalfSeconds)}</p>
                  </div>
                  <div>
                    <p className={styles.statItemLabel}>{copy.secondHalfLabel}</p>
                    <p className={styles.statItemValue}>{formatClock(result.secondHalfSeconds)}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {result && (
          <section className={bandStyles.bandSheet} aria-hidden="true">
            <div className={bandStyles.bandSheetHeader}>
              <h2 className={bandStyles.bandSheetTitle}>{copy.bandSheetTitle}</h2>
              <p className={bandStyles.bandSheetSummary}>
                {copy.raceLabels[raceKey]} · {formatClock(result.totalSeconds)} · {formatPaceSeconds(primaryPace)}
                {unitSuffix} · {copy.strategies[strategy]}
              </p>
              <p className={bandStyles.bandSheetInstructions}>{copy.bandInstructions}</p>
            </div>
            <div className={bandStyles.bandsRow}>
              {[false, true].map((isSpare) => (
                <div key={isSpare ? 'spare' : 'primary'} className={bandStyles.bandCutGuide}>
                  <div
                    className={`${bandStyles.band} ${isDoubleBand ? bandStyles.bandDouble : bandStyles.bandSingle}`}
                  >
                    <div className={bandStyles.bandHeader}>
                      <p className={bandStyles.bandBrand}>
                        PACEGURU · {copy.raceLabels[raceKey]} ({unitName})
                      </p>
                      <p className={bandStyles.bandGoal}>{formatClock(result.totalSeconds)}</p>
                      <p className={bandStyles.bandMeta}>
                        {formatPaceSeconds(primaryPace)}
                        {unitSuffix} · {copy.bandHalfLabel} {formatClock(result.firstHalfSeconds)}
                        {strategy !== 'even' ? ` · ${strategy === 'negative-mild' ? '±1.5%' : '±3%'}` : ''}
                      </p>
                    </div>
                    {isDoubleBand ? (
                      <div className={bandStyles.bandColsDouble}>
                        <div className={bandStyles.bandColLeft}>
                          {result.splits
                            .slice(0, bandSplitMid)
                            .map((row) => renderBandRow(row, false))}
                        </div>
                        <div>
                          {result.splits
                            .slice(bandSplitMid)
                            .map((row, i, arr) => renderBandRow(row, i === arr.length - 1))}
                        </div>
                      </div>
                    ) : (
                      <div>
                        {result.splits.map((row, i, arr) =>
                          renderBandRow(row, i === arr.length - 1),
                        )}
                      </div>
                    )}
                    <div className={bandStyles.bandTapeTab}>
                      <span>✂ {copy.bandTapeLabel}</span>
                      {isSpare && <span className={bandStyles.bandSpareTag}>{copy.bandSpareLabel}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {result && (
          <section className={`${styles.tableSection} ${styles.noPrint}`} aria-labelledby="splits-table-heading">
            <div className={styles.sectionHeading}>
              <div>
                <p className={styles.eyebrow}>{copy.checkpointsTitle}</p>
                <h2 id="splits-table-heading">{copy.tableTitle}</h2>
              </div>
              <p>{copy.tableDesc}</p>
            </div>

            <div className={styles.checkpointsGrid}>
              {result.checkpoints.map((cp) => (
                <div
                  key={cp.code}
                  className={`${styles.checkpointCard} ${cp.kind !== 'split' ? styles.checkpointCardHighlight : ''}`}
                >
                  <p className={styles.checkpointName}>{copy.checkpointLabels[cp.code]}</p>
                  <p className={styles.checkpointTime}>{formatClock(cp.elapsedSeconds)}</p>
                </div>
              ))}
            </div>

            <div className={`${styles.tableActions} ${styles.noPrint}`}>
              <button type="button" className={styles.actionBtn} onClick={handleCopy}>
                {copied ? copy.copiedBtn : copy.copyBtn}
              </button>
              <button
                type="button"
                className={styles.actionBtn}
                onClick={() => {
                  if (typeof window !== 'undefined') window.print();
                }}
              >
                {copy.printBtn}
              </button>
            </div>

            <table className={styles.dataTable}>
              <thead>
                <tr>
                  <th>{copy.colSplit}</th>
                  <th className={styles.numCol}>{copy.colPace}</th>
                  <th className={styles.numCol}>{copy.colSegTime}</th>
                  <th className={styles.numCol}>{copy.colElapsed}</th>
                </tr>
              </thead>
              <tbody>
                {result.splits.map((row) => {
                  const unitName = unit === 'km' ? 'km' : 'mi';
                  const splitLabel = row.isPartial
                    ? `${row.endDist.toFixed(2)} ${unitName}`
                    : `${row.index} ${unitName}`;
                  const isMilestone = !row.isPartial && row.index % 5 === 0;
                  return (
                    <tr key={row.index} className={isMilestone || row.isPartial ? styles.milestoneRow : undefined}>
                      <td>{splitLabel}</td>
                      <td className={styles.numCol}>
                        {formatPaceSeconds(row.paceSeconds)}
                        {unitSuffix}
                      </td>
                      <td className={styles.numCol}>{formatClock(row.splitSeconds)}</td>
                      <td className={styles.numCol}>
                        <strong>{formatClock(row.cumulativeSeconds)}</strong>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        )}

        <section className={`${styles.tableSection} ${styles.noPrint}`} aria-labelledby="marathon-pace-chart-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>{copy.chartEyebrow}</p>
              <h2 id="marathon-pace-chart-heading">{copy.chartTitle}</h2>
            </div>
            <p>{copy.chartDesc}</p>
          </div>
          <table className={styles.dataTable}>
            <thead>
              {locale === 'en' ? (
                <tr>
                  <th>{copy.chartColGoal}</th>
                  <th className={styles.numCol}>{copy.chartColPaceMi}</th>
                  <th className={styles.numCol}>{copy.chartColPaceKm}</th>
                  <th className={styles.numCol}>{copy.chartColHalf}</th>
                  <th className={styles.numCol}>{copy.chartCol20Mi}</th>
                </tr>
              ) : (
                <tr>
                  <th>{copy.chartColGoal}</th>
                  <th className={styles.numCol}>{copy.chartColPaceKm}</th>
                  <th className={styles.numCol}>{copy.chartColPaceMi}</th>
                  <th className={styles.numCol}>{copy.chartColHalf}</th>
                  <th className={styles.numCol}>{copy.chartCol30Km}</th>
                </tr>
              )}
            </thead>
            <tbody>
              {marathonChart.map((row) => (
                <tr key={row.goalSeconds}>
                  <td><strong>{row.finishTime}</strong></td>
                  {locale === 'en' ? (
                    <>
                      <td className={styles.numCol}>{row.paceMi}/mi</td>
                      <td className={styles.numCol}>{row.paceKm}/km</td>
                      <td className={styles.numCol}>{row.halfTime}</td>
                      <td className={styles.numCol}>{row.split20Mi}</td>
                    </>
                  ) : (
                    <>
                      <td className={styles.numCol}>{row.paceKm}/km</td>
                      <td className={styles.numCol}>{row.paceMi}/mi</td>
                      <td className={styles.numCol}>{row.halfTime}</td>
                      <td className={styles.numCol}>{row.split30Km}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={`${styles.appCta} ${styles.noPrint}`} aria-label={copy.appCtaTitle}>
          <div className={styles.appCtaText}>
            <p className={styles.eyebrow}>{copy.appCtaEyebrow}</p>
            <h2>{copy.appCtaTitle}</h2>
            <p>{copy.appCtaDescription}</p>
          </div>
          <a
            className={styles.appCtaButton}
            href={getAppStoreUrl({ locale, placement: 'pace-splits-tool' })}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.appCtaButton}
          </a>
        </section>

        <section className={`${styles.guide} ${styles.noPrint}`}>
          <p className={styles.eyebrow}>{copy.guideEyebrow}</p>
          <h2>{copy.guideTitle}</h2>
          {copy.guideParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </section>

        <section className={`${styles.faqSection} ${styles.noPrint}`} aria-labelledby="splits-faq-heading">
          <p className={styles.eyebrow}>{copy.faqEyebrow}</p>
          <h2 id="splits-faq-heading">{copy.faqTitle}</h2>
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
