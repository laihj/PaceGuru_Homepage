import {
  VDOT_MAX,
  VDOT_MIN,
  getFinishTimeForVdot,
  getPaceForVdot,
} from './vdot.js';
import { formatClock, formatPaceSeconds } from './pace-splits.js';

export const KM_PER_MILE = 1.609344;

export const PEAK_PRESETS = {
  mi: [40, 55, 70],
  km: [65, 90, 110],
};

export const WEEK_PHASES = [
  { id: 'base', startWeek: 1, endWeek: 5 },
  { id: 'stamina', startWeek: 6, endWeek: 10 },
  { id: 'peak', startWeek: 11, endWeek: 15 },
  { id: 'taper', startWeek: 16, endWeek: 18 },
];

// Original 18-week 2Q-style volume wave (inspired by Jack Daniels' 2Q principles).
const VOLUME_WAVE = [
  // Phase 1: Base & Threshold (W1–5)
  0.80, 0.85, 0.90, 0.85, 0.90,
  // Phase 2: Marathon Pace & Stamina (W6–10)
  0.95, 1.00, 0.90, 0.95, 1.00,
  // Phase 3: Peak Specific Endurance (W11–15)
  0.95, 1.00, 0.95, 1.00, 0.90,
  // Phase 4: Taper & Race Week (W16–18)
  0.80, 0.65, 0.45,
];

function roundHalf(value) {
  return Math.round(value * 2) / 2;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function phaseForWeek(weekNumber) {
  const match = WEEK_PHASES.find((phase) => weekNumber >= phase.startWeek && weekNumber <= phase.endWeek);
  return match ? match.id : 'base';
}

export function getVdotTrainingPaces(vdot) {
  const numericVdot = Number(vdot);
  if (!Number.isFinite(numericVdot) || numericVdot < VDOT_MIN || numericVdot > VDOT_MAX) {
    return null;
  }

  const marathonKm = getPaceForVdot(numericVdot, '422');
  const halfKm = getPaceForVdot(numericVdot, '211');
  const tenKm = getPaceForVdot(numericVdot, '100');
  const fiveKm = getPaceForVdot(numericVdot, '50');
  const threeKm = getPaceForVdot(numericVdot, '30');
  const mileKm = getPaceForVdot(numericVdot, '16');

  if ([marathonKm, halfKm, tenKm, fiveKm, threeKm, mileKm].some((value) => !Number.isFinite(value))) {
    return null;
  }

  const thresholdKm = 0.55 * tenKm + 0.45 * halfKm;
  const intervalKm = 0.65 * threeKm + 0.35 * fiveKm;
  const repetitionKm = mileKm;
  const easyFastKm = marathonKm * 1.13;
  const easySlowKm = marathonKm * 1.24;

  const marathonFinishSeconds = getFinishTimeForVdot(numericVdot, '422');

  const packZone = (kmSec) => ({
    kmSec,
    miSec: kmSec * KM_PER_MILE,
    km: formatPaceSeconds(kmSec),
    mi: formatPaceSeconds(kmSec * KM_PER_MILE),
  });

  return {
    vdot: Math.round(numericVdot * 10) / 10,
    marathonFinishSeconds,
    marathonFinishTime: formatClock(marathonFinishSeconds),
    easyFast: packZone(easyFastKm),
    easySlow: packZone(easySlowKm),
    marathon: packZone(marathonKm),
    threshold: packZone(thresholdKm),
    interval: packZone(intervalKm),
    repetition: packZone(repetitionKm),
  };
}

function formatSegmentDistance(distance) {
  return Number.isInteger(distance) ? String(distance) : distance.toFixed(1);
}

function formatWorkoutSummary(segments) {
  return segments
    .map((seg) => {
      if (seg.reps && seg.reps > 1) {
        const restLabel = seg.restMin ? ` (${seg.restMin}m jog)` : '';
        return `${seg.reps}×${formatSegmentDistance(seg.distance)}${seg.zone}${restLabel}`;
      }
      return `${formatSegmentDistance(seg.distance)}${seg.zone}`;
    })
    .join(' + ');
}

function buildWorkout(code, titleKey, segments, exactTotal = null) {
  const cleanSegments = segments.filter((seg) => seg.distance > 0);
  const totalDistance = exactTotal !== null
    ? exactTotal
    : roundHalf(cleanSegments.reduce((sum, seg) => sum + seg.distance * (seg.reps || 1), 0));
  return {
    code,
    titleKey,
    segments: cleanSegments,
    totalDistance,
    summary: formatWorkoutSummary(cleanSegments),
  };
}

function distributeEasyPool(easyPool, count) {
  const safeCount = Math.max(1, count);
  if (easyPool <= 0) return [];
  const totalHalves = Math.round(easyPool * 2);
  const baseHalves = Math.floor(totalHalves / safeCount);
  const remainder = totalHalves % safeCount;

  const runs = [];
  for (let i = 0; i < safeCount; i += 1) {
    const val = (baseHalves + (i < remainder ? 1 : 0)) / 2;
    if (val > 0) runs.push(val);
  }
  return runs;
}

export function generateDaniels2QPlan({
  vdot,
  peakMileage,
  unit = 'mi',
  runDays = 5,
}) {
  const paces = getVdotTrainingPaces(vdot);
  const safeUnit = unit === 'km' ? 'km' : 'mi';
  const minPeak = safeUnit === 'km' ? 40 : 25;
  const maxPeak = safeUnit === 'km' ? 190 : 120;
  const numericPeak = Number(peakMileage);
  const numericDays = Number(runDays);

  if (
    !paces
    || !Number.isFinite(numericPeak)
    || numericPeak < minPeak
    || numericPeak > maxPeak
    || ![4, 5, 6].includes(numericDays)
  ) {
    return null;
  }

  const isKm = safeUnit === 'km';
  const maxQ1 = isKm ? 29 : 18;
  const maxM = isKm ? 22 : 14;
  const maxI = isKm ? 8 : 5;
  const marathonDistance = isKm ? 42.2 : 26.2;

  const warmupBase = isKm ? 3 : 2;
  const cooldownBase = isKm ? 2 : 1.5;

  const capT = (weekly) => Math.max(isKm ? 3 : 2, Math.floor(weekly * 0.10 * 2) / 2);
  const capM = (weekly) => Math.min(maxM, Math.max(isKm ? 6 : 4, Math.floor(weekly * 0.20 * 2) / 2));
  const capI = (weekly) => Math.min(maxI, Math.max(isKm ? 3 : 2, Math.floor(weekly * 0.08 * 2) / 2));

  const weeks = VOLUME_WAVE.map((factor, index) => {
    const weekNumber = index + 1;
    const phase = phaseForWeek(weekNumber);
    const weeklyTarget = roundHalf(numericPeak * factor);
    const q1Cap = Math.min(maxQ1, Math.floor(weeklyTarget * 0.28 * 2) / 2);

    const tBudget = capT(weeklyTarget);
    const mBudget = capM(weeklyTarget);
    const iBudget = capI(weeklyTarget);

    let q1;
    let q2;

    if (weekNumber === 18) {
      // Race Week: short shakeout tune-up + Marathon Race Day
      q2 = buildWorkout('Q2', 'raceShakeout', [
        { zone: 'E', distance: isKm ? 3 : 2 },
        { zone: 'M', distance: isKm ? 3 : 2 },
        { zone: 'E', distance: isKm ? 2 : 1 },
      ]);
      q1 = buildWorkout('Q1', 'raceDay', [
        { zone: 'M', distance: marathonDistance },
      ], marathonDistance);
    } else if (weekNumber === 1) {
      // Gentle ramp-in: keep Week 1 Q1 as a pure aerobic long run; only introduce T midweek (Q2).
      q1 = buildWorkout('Q1', 'longAerobicBase', [
        { zone: 'E', distance: Math.max(isKm ? 12 : 8, roundHalf(q1Cap * 0.9)) },
      ]);

      const q2T = Math.max(isKm ? 1.5 : 1, Math.floor((tBudget * 0.75) / 2 * 2) / 2);
      q2 = buildWorkout('Q2', 'thresholdCruise', [
        { zone: 'E', distance: warmupBase },
        { zone: 'T', distance: q2T, reps: 2, restMin: 2 },
        { zone: 'E', distance: cooldownBase },
      ]);
    } else if (phase === 'base') {
      // Foundation: aerobic endurance + controlled Threshold cruise intervals
      const tReps = 2;
      const tEach = Math.max(isKm ? 1.5 : 1, Math.floor((tBudget * 0.85) / tReps * 2) / 2);
      const longEasyBudget = Math.max(isKm ? 6 : 4, q1Cap - warmupBase - tEach * tReps);
      const longRunM = weekNumber % 2 === 0 ? Math.min(mBudget * 0.5, roundHalf(longEasyBudget * 0.45)) : 0;
      const longRunE = roundHalf(longEasyBudget - longRunM);

      q1 = buildWorkout('Q1', longRunM > 0 ? 'enduranceMarathonBlend' : 'longEasyWithThreshold', [
        { zone: 'E', distance: Math.max(isKm ? 3 : 2, roundHalf(longRunE * 0.65)) },
        ...(longRunM > 0 ? [{ zone: 'M', distance: longRunM }] : []),
        { zone: 'T', distance: tEach, reps: weekNumber === 1 ? 1 : 2, restMin: 2 },
        { zone: 'E', distance: Math.max(isKm ? 2 : 1, roundHalf(longRunE * 0.35)) },
      ]);

      const q2T = Math.max(isKm ? 1.5 : 1, Math.floor((tBudget * 0.9) / 2 * 2) / 2);
      q2 = buildWorkout('Q2', 'thresholdCruise', [
        { zone: 'E', distance: warmupBase },
        { zone: 'T', distance: q2T, reps: 2, restMin: 2 },
        { zone: 'E', distance: cooldownBase },
      ]);
    } else if (phase === 'stamina') {
      // Marathon Pace & Stamina: sustained M blocks + T finish + VO2max Intervals
      const mBlock = roundHalf(Math.min(mBudget, q1Cap - warmupBase - cooldownBase - (isKm ? 2 : 1)));
      const tFinish = Math.max(isKm ? 1.5 : 1, Math.min(roundHalf(tBudget * 0.4), isKm ? 3 : 2));
      const actualM = Math.max(isKm ? 4 : 3, roundHalf(Math.min(mBlock, q1Cap - warmupBase - tFinish - cooldownBase)));

      q1 = buildWorkout('Q1', 'marathonPaceFinish', [
        { zone: 'E', distance: warmupBase },
        { zone: 'M', distance: actualM },
        { zone: 'T', distance: tFinish },
        { zone: 'E', distance: cooldownBase },
      ]);

      const useIntervals = weekNumber === 7 || weekNumber === 9;
      if (useIntervals) {
        const repDist = isKm ? 1 : 0.5;
        const reps = Math.max(3, Math.min(6, Math.floor(iBudget / repDist)));
        q2 = buildWorkout('Q2', 'vo2Intervals', [
          { zone: 'E', distance: warmupBase },
          { zone: 'I', distance: repDist, reps, restMin: 3 },
          { zone: 'E', distance: cooldownBase },
        ]);
      } else {
        const q2T = Math.max(isKm ? 1.5 : 1, Math.floor((tBudget * 0.9) / 2 * 2) / 2);
        q2 = buildWorkout('Q2', 'sustainedThreshold', [
          { zone: 'E', distance: warmupBase },
          { zone: 'T', distance: q2T, reps: 2, restMin: 2 },
          { zone: 'E', distance: cooldownBase },
        ]);
      }
    } else if (phase === 'peak') {
      // Peak Specific Endurance: longest M+T combos simulating late-race fatigue
      const mFirst = roundHalf(Math.min(mBudget * 0.55, (q1Cap - warmupBase - cooldownBase) * 0.45));
      const tMid = Math.max(isKm ? 1.5 : 1, Math.min(roundHalf(tBudget * 0.5), isKm ? 4 : 2.5));
      const mSecond = Math.max(isKm ? 3 : 2, roundHalf(Math.min(mBudget - mFirst, q1Cap - warmupBase - mFirst - tMid - cooldownBase)));

      q1 = buildWorkout('Q1', 'peakCombo', [
        { zone: 'E', distance: warmupBase },
        { zone: 'M', distance: Math.max(isKm ? 3 : 2, mFirst) },
        { zone: 'T', distance: tMid },
        { zone: 'M', distance: mSecond },
        { zone: 'E', distance: cooldownBase },
      ]);

      const useIntervals = weekNumber === 12 || weekNumber === 14;
      if (useIntervals) {
        const repDist = isKm ? 1 : 0.5;
        const reps = Math.max(3, Math.min(6, Math.floor(iBudget / repDist)));
        q2 = buildWorkout('Q2', 'intervalPlusThreshold', [
          { zone: 'E', distance: warmupBase },
          { zone: 'I', distance: repDist, reps, restMin: 3 },
          { zone: 'T', distance: Math.max(isKm ? 1.5 : 1, roundHalf(tBudget * 0.35)) },
          { zone: 'E', distance: cooldownBase },
        ]);
      } else {
        const tTotal = Math.max(isKm ? 3 : 2, roundHalf(tBudget * 0.9));
        q2 = buildWorkout('Q2', 'tempoBlock', [
          { zone: 'E', distance: warmupBase },
          { zone: 'T', distance: tTotal },
          { zone: 'E', distance: cooldownBase },
        ]);
      }
    } else {
      // Taper weeks 16 & 17: maintain rhythm, drop volume
      const mTaper = roundHalf(weekNumber === 16 ? Math.min(mBudget * 0.55, isKm ? 10 : 6) : Math.min(mBudget * 0.4, isKm ? 7 : 4));
      const tTaper = roundHalf(weekNumber === 16 ? tBudget * 0.7 : tBudget * 0.5);
      q1 = buildWorkout('Q1', 'taperSteady', [
        { zone: 'E', distance: warmupBase },
        { zone: 'M', distance: Math.max(isKm ? 3 : 2, mTaper) },
        { zone: 'E', distance: cooldownBase },
      ]);
      q2 = buildWorkout('Q2', 'taperThreshold', [
        { zone: 'E', distance: warmupBase },
        { zone: 'T', distance: Math.max(isKm ? 1.5 : 1, tTaper) },
        { zone: 'E', distance: cooldownBase },
      ]);
    }

    // Ensure Q1 never exceeds cap on non-race weeks
    const qualityTotal = roundHalf(q1.totalDistance + q2.totalDistance);
    const effectiveTarget = weekNumber === 18
      ? Math.max(weeklyTarget, roundHalf(marathonDistance + q2.totalDistance + (isKm ? 6 : 4)))
      : Math.max(weeklyTarget, qualityTotal);

    const easyPool = weekNumber === 18
      ? roundHalf(effectiveTarget - marathonDistance - q2.totalDistance)
      : Math.max(0, roundHalf(effectiveTarget - qualityTotal));

    const easyDays = Math.max(1, numericDays - 2);
    const suggestedEasyRuns = distributeEasyPool(easyPool, easyDays);

    return {
      week: weekNumber,
      phase,
      volumeFactor: factor,
      weeklyTarget: effectiveTarget,
      q1,
      q2,
      easyPool,
      suggestedEasyRuns,
      isRaceWeek: weekNumber === 18,
    };
  });

  return {
    unit: safeUnit,
    peakMileage: numericPeak,
    runDays: numericDays,
    paces,
    weeks,
  };
}

export function getWeekDateRange(raceDateStr, weekNumber) {
  if (typeof raceDateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(raceDateStr)) {
    return null;
  }
  const week = Number(weekNumber);
  if (!Number.isInteger(week) || week < 1 || week > 18) return null;

  const [year, month, day] = raceDateStr.split('-').map(Number);
  const raceUtc = new Date(Date.UTC(year, month - 1, day));
  if (
    raceUtc.getUTCFullYear() !== year
    || raceUtc.getUTCMonth() !== month - 1
    || raceUtc.getUTCDate() !== day
  ) {
    return null;
  }

  const msPerDay = 86400000;
  const endUtc = new Date(raceUtc.getTime() - (18 - week) * 7 * msPerDay);
  const startUtc = new Date(endUtc.getTime() - 6 * msPerDay);

  const toIso = (d) => d.toISOString().slice(0, 10);
  return {
    startIso: toIso(startUtc),
    endIso: toIso(endUtc),
    raceIso: toIso(raceUtc),
  };
}
