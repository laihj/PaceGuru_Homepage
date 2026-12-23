'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PEAK_PRESETS,
  WEEK_PHASES,
  generateDaniels2QPlan,
  getWeekDateRange,
} from '../../../lib/daniels-2q';
import { getVdotForRace } from '../../../lib/vdot';
import { daniels2QPath, getDaniels2QCopy } from '../../../lib/daniels-2q-seo';
import { getAppStoreUrl } from '../../../lib/app-store';
import { SUPPORTED_LOCALES, LOCALE_NAMES } from '../../../lib/i18n';
import MobileStickyCTA from '../../../components/MobileStickyCTA';
import toolStyles from '../tools.module.css';
import styles from './daniels2q.module.css';

const DEFAULT_RACE_TIMES = {
  '50': { hours: '0', minutes: '20', seconds: '0' },
  '100': { hours: '0', minutes: '42', seconds: '0' },
  '211': { hours: '1', minutes: '32', seconds: '0' },
};

function formatDist(val) {
  return Number.isInteger(val) ? String(val) : val.toFixed(1);
}

function formatShortDate(iso, locale) {
  const [year, month, day] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(year, month - 1, day));
  const loc = locale === 'zh' ? 'zh-CN' : locale === 'ja' ? 'ja-JP' : 'en-US';
  return new Intl.DateTimeFormat(loc, {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(dt);
}

function getWorkoutPaceChips(workout, paces, unit) {
  const unitSuffix = `/${unit}`;
  const seen = new Set();
  const chips = [];
  for (const seg of workout.segments) {
    if (seen.has(seg.zone)) continue;
    seen.add(seg.zone);
    if (seg.zone === 'E') {
      chips.push(`E ${paces.easyFast[unit]}–${paces.easySlow[unit]}${unitSuffix}`);
    } else if (seg.zone === 'M') {
      chips.push(`M ${paces.marathon[unit]}${unitSuffix}`);
    } else if (seg.zone === 'T') {
      chips.push(`T ${paces.threshold[unit]}${unitSuffix}`);
    } else if (seg.zone === 'I') {
      chips.push(`I ${paces.interval[unit]}${unitSuffix}`);
    } else if (seg.zone === 'R') {
      chips.push(`R ${paces.repetition[unit]}${unitSuffix}`);
    }
  }
  return chips;
}

export default function Daniels2QCalculator({ locale = 'en' }) {
  const copy = getDaniels2QCopy(locale);
  const defaultUnit = locale === 'en' ? 'mi' : 'km';

  const [mode, setMode] = useState('race');
  const [raceKey, setRaceKey] = useState('50');
  const [time, setTime] = useState(DEFAULT_RACE_TIMES['50']);
  const [directVdot, setDirectVdot] = useState(50);
  const [unit, setUnit] = useState(defaultUnit);
  const [peakMileage, setPeakMileage] = useState(defaultUnit === 'mi' ? 55 : 90);
  const [runDays, setRunDays] = useState(5);
  const [raceDate, setRaceDate] = useState('');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [copied, setCopied] = useState(false);

  const raceSeconds = useMemo(() => {
    const h = time.hours === '' ? NaN : Number(time.hours);
    const m = time.minutes === '' ? NaN : Number(time.minutes);
    const s = time.seconds === '' ? NaN : Number(time.seconds);
    if (
      !Number.isInteger(h)
      || !Number.isInteger(m)
      || !Number.isInteger(s)
      || h < 0
      || m < 0
      || m >= 60
      || s < 0
      || s >= 60
    ) {
      return NaN;
    }
    return h * 3600 + m * 60 + s;
  }, [time]);

  const effectiveVdot = useMemo(() => {
    if (mode === 'vdot') return Number(directVdot);
    if (!Number.isFinite(raceSeconds) || raceSeconds <= 0) return null;
    return getVdotForRace(raceKey, raceSeconds);
  }, [mode, directVdot, raceKey, raceSeconds]);

  const plan = useMemo(
    () => (effectiveVdot === null ? null : generateDaniels2QPlan({
      vdot: effectiveVdot,
      peakMileage: Number(peakMileage),
      unit,
      runDays,
    })),
    [effectiveVdot, peakMileage, unit, runDays],
  );

  const visibleWeeks = useMemo(() => {
    if (!plan) return [];
    if (phaseFilter === 'all') return plan.weeks;
    return plan.weeks.filter((w) => w.phase === phaseFilter);
  }, [plan, phaseFilter]);

  function switchUnit(nextUnit) {
    if (nextUnit === unit) return;
    setUnit(nextUnit);
    setPeakMileage(nextUnit === 'mi' ? 55 : 90);
  }

  function selectRace(nextRaceKey) {
    setRaceKey(nextRaceKey);
    setTime(DEFAULT_RACE_TIMES[nextRaceKey]);
  }

  function updateTimePart(part, val) {
    if (!/^\d{0,2}$/.test(val)) return;
    setTime((curr) => ({ ...curr, [part]: val }));
  }

  async function handleCopy() {
    if (!plan || typeof navigator === 'undefined' || !navigator.clipboard) return;
    const u = plan.unit;
    const lines = [
      `PaceGuru Daniels 2Q-Style 18-Week Plan | VDOT ${plan.paces.vdot} | Peak ${plan.peakMileage} ${u}/wk`,
      `Paces (/${u}): E ${plan.paces.easyFast[u]}–${plan.paces.easySlow[u]} | M ${plan.paces.marathon[u]} | T ${plan.paces.threshold[u]} | I ${plan.paces.interval[u]} | R ${plan.paces.repetition[u]}`,
      '',
      ...plan.weeks.map((w) => {
        const range = getWeekDateRange(raceDate, w.week);
        const datePart = range ? ` [${range.startIso} – ${range.endIso}]` : '';
        return `W${w.week}${datePart} (${w.weeklyTarget} ${u}): Q1 ${w.q1.summary} | Q2 ${w.q2.summary} | Easy pool ${w.easyPool} ${u}`;
      }),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted contexts
    }
  }

  const unitSuffix = `/${unit}`;

  return (
    <main className={toolStyles.page}>
      <div className={toolStyles.shell}>
        <header className={`${toolStyles.header} ${toolStyles.noPrint}`}>
          <Link className={toolStyles.brand} href={`/${locale}`}>
            <span className={toolStyles.brandMark}>P</span>
            <span>PaceGuru</span>
          </Link>
          <div className={toolStyles.headerTools}>
            <nav className={toolStyles.languageNav} aria-label="Language">
              {SUPPORTED_LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={daniels2QPath(loc)}
                  lang={loc}
                  className={loc === locale ? toolStyles.localeLinkActive : toolStyles.localeLink}
                >
                  {LOCALE_NAMES[loc]}
                </Link>
              ))}
            </nav>
            <Link className={toolStyles.siblingLink} href={`/tools/vdot/${locale}`}>
              {copy.vdotLinkLabel}
            </Link>
            <a className={toolStyles.siblingLink} href={`/plans/hanson?lang=${locale === 'zh' ? 'zh' : 'en'}`}>
              {copy.hansonLinkLabel}
            </a>
          </div>
        </header>

        <section className={toolStyles.hero}>
          <p className={toolStyles.eyebrow}>{copy.eyebrow}</p>
          <h1>{copy.heroTitle}</h1>
          <p>{copy.heroDescription}</p>
        </section>

        <section className={`${toolStyles.calculator} ${toolStyles.noPrint}`} aria-labelledby="daniels-input-heading">
          <div className={toolStyles.inputPanel}>
            <div className={toolStyles.panelHeading}>
              <p className={toolStyles.step}>01</p>
              <h2 id="daniels-input-heading">{copy.stepOne}</h2>
              <p>{copy.stepOneDesc}</p>
            </div>

            <div className={toolStyles.segmented} role="group" aria-label="Fitness input mode">
              <button
                type="button"
                className={`${toolStyles.chipButton} ${mode === 'race' ? toolStyles.chipButtonActive : ''}`}
                aria-pressed={mode === 'race'}
                onClick={() => setMode('race')}
              >
                {copy.modeRace}
              </button>
              <button
                type="button"
                className={`${toolStyles.chipButton} ${mode === 'vdot' ? toolStyles.chipButtonActive : ''}`}
                aria-pressed={mode === 'vdot'}
                onClick={() => setMode('vdot')}
              >
                {copy.modeVdot}
              </button>
            </div>

            {mode === 'race' ? (
              <>
                <div className={toolStyles.fieldGroup}>
                  <span className={toolStyles.fieldLabel}>{copy.raceLabel}</span>
                  <div className={toolStyles.segmentedThree}>
                    {['50', '100', '211'].map((key) => (
                      <button
                        key={key}
                        type="button"
                        className={`${toolStyles.chipButton} ${raceKey === key ? toolStyles.chipButtonActive : ''}`}
                        aria-pressed={raceKey === key}
                        onClick={() => selectRace(key)}
                      >
                        {copy.raceLabels[key]}
                      </button>
                    ))}
                  </div>
                </div>

                <fieldset className={toolStyles.fieldGroup} style={{ border: 0, padding: 0 }}>
                  <legend className={toolStyles.fieldLabel}>{copy.finishTimeLegend}</legend>
                  <div className={toolStyles.threeColInputs}>
                    <label className={toolStyles.underlineInputWrap}>
                      <input
                        aria-label={copy.hours}
                        inputMode="numeric"
                        value={time.hours}
                        onChange={(e) => updateTimePart('hours', e.target.value)}
                      />
                      <span>{copy.hours}</span>
                    </label>
                    <label className={toolStyles.underlineInputWrap}>
                      <input
                        aria-label={copy.minutes}
                        inputMode="numeric"
                        value={time.minutes}
                        onChange={(e) => updateTimePart('minutes', e.target.value)}
                      />
                      <span>{copy.minutes}</span>
                    </label>
                    <label className={toolStyles.underlineInputWrap}>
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
              </>
            ) : (
              <div className={toolStyles.fieldGroup}>
                <label className={toolStyles.fieldLabel} htmlFor="vdot-slider">
                  {copy.vdotInputLabel}
                </label>
                <div className={styles.vdotRangeRow}>
                  <input
                    id="vdot-slider"
                    type="range"
                    min="25"
                    max="80"
                    step="0.5"
                    value={directVdot}
                    onChange={(e) => setDirectVdot(Number(e.target.value))}
                    className={styles.vdotSlider}
                  />
                  <span className={styles.vdotNumberBadge}>{Number(directVdot).toFixed(1)}</span>
                </div>
              </div>
            )}

            <div className={toolStyles.fieldGroup}>
              <span className={toolStyles.fieldLabel}>{copy.unitLabel}</span>
              <div className={toolStyles.segmented}>
                <button
                  type="button"
                  className={`${toolStyles.chipButton} ${unit === 'mi' ? toolStyles.chipButtonActive : ''}`}
                  aria-pressed={unit === 'mi'}
                  onClick={() => switchUnit('mi')}
                >
                  {copy.unitMi}
                </button>
                <button
                  type="button"
                  className={`${toolStyles.chipButton} ${unit === 'km' ? toolStyles.chipButtonActive : ''}`}
                  aria-pressed={unit === 'km'}
                  onClick={() => switchUnit('km')}
                >
                  {copy.unitKm}
                </button>
              </div>
            </div>

            <div className={toolStyles.fieldGroup}>
              <span className={toolStyles.fieldLabel}>{copy.peakLabel} ({unit}/wk)</span>
              <div className={styles.peakControls}>
                {PEAK_PRESETS[unit].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    className={`${toolStyles.chipButton} ${Number(peakMileage) === preset ? toolStyles.chipButtonActive : ''}`}
                    aria-pressed={Number(peakMileage) === preset}
                    onClick={() => setPeakMileage(preset)}
                  >
                    {preset} {unit}
                  </button>
                ))}
                <input
                  type="number"
                  min={unit === 'mi' ? 25 : 40}
                  max={unit === 'mi' ? 120 : 190}
                  aria-label={copy.peakLabel}
                  value={peakMileage}
                  onChange={(e) => setPeakMileage(e.target.value)}
                  className={styles.peakInput}
                />
              </div>
            </div>

            <div className={toolStyles.fieldGroup}>
              <span className={toolStyles.fieldLabel}>{copy.runDaysLabel}</span>
              <div className={styles.daysRow}>
                {[4, 5, 6].map((days) => (
                  <button
                    key={days}
                    type="button"
                    className={`${toolStyles.chipButton} ${runDays === days ? toolStyles.chipButtonActive : ''}`}
                    aria-pressed={runDays === days}
                    onClick={() => setRunDays(days)}
                  >
                    {days}
                  </button>
                ))}
              </div>
            </div>

            <div className={toolStyles.fieldGroup}>
              <label className={toolStyles.fieldLabel} htmlFor="daniels-race-date">
                {copy.raceDateLabel}
              </label>
              <div className={styles.dateRow}>
                <input
                  id="daniels-race-date"
                  type="date"
                  value={raceDate}
                  onChange={(e) => setRaceDate(e.target.value)}
                  className={styles.dateInput}
                />
                {raceDate && (
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => setRaceDate('')}
                  >
                    {copy.raceDateClear}
                  </button>
                )}
              </div>
              <p className={styles.fieldHint}>{copy.raceDateHint}</p>
            </div>
          </div>

          <div className={toolStyles.resultPanel} aria-live="polite">
            <p className={toolStyles.step}>02</p>
            {!plan ? (
              <div className={toolStyles.emptyResult}>
                <h2>{copy.invalidTitle}</h2>
                <p>{copy.invalidDesc}</p>
              </div>
            ) : (
              <>
                <p className={toolStyles.resultLabel}>{copy.computedVdotLabel}</p>
                <p className={toolStyles.heroMetricValue}>{plan.paces.vdot.toFixed(1)}</p>
                <p className={toolStyles.resultCaption}>
                  {copy.zoneLabels.E.name}: {plan.paces.easyFast[unit]}–{plan.paces.easySlow[unit]}{unitSuffix} ·{' '}
                  {copy.zoneLabels.M.name}: {plan.paces.marathon[unit]}{unitSuffix} ·{' '}
                  {copy.zoneLabels.T.name}: {plan.paces.threshold[unit]}{unitSuffix}
                </p>
                <div className={toolStyles.resultRule} />
                <div className={toolStyles.statGrid}>
                  <div>
                    <p className={toolStyles.statItemLabel}>{copy.predictedMarathonLabel}</p>
                    <p className={toolStyles.statItemValue}>{plan.paces.marathonFinishTime}</p>
                  </div>
                  <div>
                    <p className={toolStyles.statItemLabel}>{copy.peakLabel}</p>
                    <p className={toolStyles.statItemValue}>{plan.peakMileage} {unit}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {plan && (
          <>
            <section className={toolStyles.tableSection} aria-labelledby="paces-heading">
              <div className={toolStyles.sectionHeading}>
                <div>
                  <p className={toolStyles.eyebrow}>{copy.pacesEyebrow}</p>
                  <h2 id="paces-heading">{copy.pacesTitle}</h2>
                </div>
                <p>{copy.pacesDesc}</p>
              </div>
              <div className={styles.paceGrid}>
                <div className={styles.paceCard}>
                  <span className={styles.paceZoneCode}>E</span>
                  <div className={styles.paceValue}>
                    {plan.paces.easyFast[unit]}–{plan.paces.easySlow[unit]}
                  </div>
                  <p className={styles.paceDesc}>
                    <strong>{copy.zoneLabels.E.name}</strong> · {copy.zoneLabels.E.desc}
                  </p>
                </div>
                {['M', 'T', 'I', 'R'].map((code) => {
                  const zoneKey = code === 'M' ? 'marathon' : code === 'T' ? 'threshold' : code === 'I' ? 'interval' : 'repetition';
                  return (
                    <div key={code} className={styles.paceCard}>
                      <span className={styles.paceZoneCode}>{code}</span>
                      <div className={styles.paceValue}>
                        {plan.paces[zoneKey][unit]}
                        {unitSuffix}
                      </div>
                      <p className={styles.paceDesc}>
                        <strong>{copy.zoneLabels[code].name}</strong> · {copy.zoneLabels[code].desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className={toolStyles.tableSection} aria-labelledby="schedule-heading">
              <div className={toolStyles.sectionHeading}>
                <div>
                  <p className={toolStyles.eyebrow}>{copy.scheduleEyebrow}</p>
                  <h2 id="schedule-heading">{copy.scheduleTitle}</h2>
                </div>
                <p>{copy.scheduleDesc}</p>
              </div>

              <p className={styles.prereqNote}>{copy.prereqNote}</p>

              <div className={`${toolStyles.tableActions} ${toolStyles.noPrint}`}>
                <button type="button" className={toolStyles.actionBtn} onClick={handleCopy}>
                  {copied ? copy.copiedBtn : copy.copyBtn}
                </button>
                <button
                  type="button"
                  className={toolStyles.actionBtn}
                  onClick={() => {
                    if (typeof window !== 'undefined') window.print();
                  }}
                >
                  {copy.printBtn}
                </button>
              </div>

              <div className={`${styles.phaseBar} ${toolStyles.noPrint}`} role="group" aria-label="Filter by phase">
                <button
                  type="button"
                  className={phaseFilter === 'all' ? styles.phasePillActive : styles.phasePill}
                  onClick={() => setPhaseFilter('all')}
                >
                  {copy.phaseAll}
                </button>
                {WEEK_PHASES.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    className={phaseFilter === phase.id ? styles.phasePillActive : styles.phasePill}
                    onClick={() => setPhaseFilter(phase.id)}
                  >
                    {copy.phaseNames[phase.id]}
                  </button>
                ))}
              </div>

              <div className={styles.weeksList}>
                {visibleWeeks.map((week) => {
                  const range = getWeekDateRange(raceDate, week.week);
                  const q1Chips = getWorkoutPaceChips(week.q1, plan.paces, unit);
                  const q2Chips = getWorkoutPaceChips(week.q2, plan.paces, unit);

                  return (
                    <article
                      key={week.week}
                      className={`${styles.weekCard} ${week.isRaceWeek ? styles.weekCardRace : ''}`}
                    >
                      <div className={styles.weekHeader}>
                        <div className={styles.weekTitleGroup}>
                          <h3 className={styles.weekNumber}>
                            {locale === 'zh' || locale === 'ja'
                              ? `${copy.weekPrefix} ${week.week} 周`
                              : `${copy.weekPrefix} ${week.week}`}
                          </h3>
                          <span className={styles.phaseBadge}>{copy.phaseNames[week.phase]}</span>
                          {range && (
                            <span className={styles.dateBadge}>
                              {formatShortDate(range.startIso, locale)} – {formatShortDate(range.endIso, locale)}
                              {week.isRaceWeek ? ` · ${copy.raceDayLabel}: ${formatShortDate(range.raceIso, locale)}` : ''}
                            </span>
                          )}
                        </div>
                        <span className={styles.weekTarget}>
                          {copy.weeklyTotalLabel}: {formatDist(week.weeklyTarget)} {unit}
                        </span>
                      </div>

                      <div className={styles.weekGrid}>
                        <div className={styles.workoutBox}>
                          <div className={styles.boxLabelRow}>
                            <span className={styles.boxTag}>{copy.q1Badge}</span>
                            <span className={styles.boxTotal}>{formatDist(week.q1.totalDistance)} {unit}</span>
                          </div>
                          <p className={styles.workoutTitle}>{copy.workoutTitles[week.q1.titleKey]}</p>
                          <p className={styles.workoutFormula}>{week.q1.summary}</p>
                          <div className={styles.paceChips}>
                            {q1Chips.map((chip) => (
                              <span key={chip} className={styles.paceChip}>{chip}</span>
                            ))}
                          </div>
                        </div>

                        <div className={styles.workoutBox}>
                          <div className={styles.boxLabelRow}>
                            <span className={styles.boxTag}>{copy.q2Badge}</span>
                            <span className={styles.boxTotal}>{formatDist(week.q2.totalDistance)} {unit}</span>
                          </div>
                          <p className={styles.workoutTitle}>{copy.workoutTitles[week.q2.titleKey]}</p>
                          <p className={styles.workoutFormula}>{week.q2.summary}</p>
                          <div className={styles.paceChips}>
                            {q2Chips.map((chip) => (
                              <span key={chip} className={styles.paceChip}>{chip}</span>
                            ))}
                          </div>
                        </div>

                        <div className={styles.easyPoolBox}>
                          <div className={styles.boxLabelRow}>
                            <span className={styles.boxTag}>{copy.easyPoolLabel}</span>
                            <span className={styles.boxTotal}>{formatDist(week.easyPool)} {unit}</span>
                          </div>
                          <p className={styles.easySplitText}>
                            {week.isRaceWeek
                              ? copy.raceWeekNote
                              : `${copy.suggestedSplitLabel}: ${week.suggestedEasyRuns.map((d) => `${formatDist(d)} ${unit}`).join(' · ')}`}
                          </p>
                          {!week.isRaceWeek && (
                            <p className={styles.easySplitText}>{copy.restDayNote}</p>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </>
        )}

        <section className={`${toolStyles.appCta} ${toolStyles.noPrint}`} aria-label={copy.appCtaTitle}>
          <div className={toolStyles.appCtaText}>
            <p className={toolStyles.eyebrow}>{copy.appCtaEyebrow}</p>
            <h2>{copy.appCtaTitle}</h2>
            <p>{copy.appCtaDescription}</p>
          </div>
          <a
            className={toolStyles.appCtaButton}
            href={getAppStoreUrl({ locale, placement: 'daniels-2q-tool' })}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.appCtaButton}
          </a>
        </section>

        <section className={`${toolStyles.guide} ${toolStyles.noPrint}`}>
          <p className={toolStyles.eyebrow}>{copy.guideEyebrow}</p>
          <h2>{copy.guideTitle}</h2>
          {copy.guideParagraphs.map((para) => (
            <p key={para}>{para}</p>
          ))}
        </section>

        <section className={`${toolStyles.faqSection} ${toolStyles.noPrint}`} aria-labelledby="daniels-faq-heading">
          <p className={toolStyles.eyebrow}>{copy.faqEyebrow}</p>
          <h2 id="daniels-faq-heading">{copy.faqTitle}</h2>
          <div className={toolStyles.faqGrid}>
            {copy.faqs.map((faq) => (
              <article key={faq.q} className={toolStyles.faqCard}>
                <h3>{faq.q}</h3>
                <p>{faq.a}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${toolStyles.relatedBox} ${toolStyles.noPrint}`}>
          <h3>{copy.relatedTitle}</h3>
          <div className={toolStyles.relatedLinks}>
            {copy.relatedLinks.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label} →
              </a>
            ))}
          </div>
        </section>

        <footer className={`${toolStyles.footer} ${toolStyles.noPrint}`}>
          <p>{copy.footerNote}</p>
          <Link href={`/${locale}`}>{copy.footerHome}</Link>
        </footer>
      </div>

      <MobileStickyCTA locale={locale} placement="daniels-2q-sticky" />
    </main>
  );
}
