export const RACE_PRESETS = {
  '5k': {
    key: '5k',
    km: 5,
    mi: 3.106856,
    defaultSeconds: 25 * 60,
    quickGoals: [18 * 60, 20 * 60, 22 * 60, 25 * 60, 30 * 60],
  },
  '10k': {
    key: '10k',
    km: 10,
    mi: 6.213712,
    defaultSeconds: 50 * 60,
    quickGoals: [38 * 60, 40 * 60, 45 * 60, 50 * 60, 60 * 60],
  },
  half: {
    key: 'half',
    km: 21.0975,
    mi: 13.109379,
    defaultSeconds: 105 * 60,
    quickGoals: [85 * 60, 90 * 60, 100 * 60, 105 * 60, 120 * 60],
  },
  marathon: {
    key: 'marathon',
    km: 42.195,
    mi: 26.218757,
    defaultSeconds: 210 * 60,
    quickGoals: [180 * 60, 195 * 60, 210 * 60, 225 * 60, 240 * 60, 270 * 60],
  },
};

export const PACING_STRATEGIES = {
  even: { key: 'even', delta: 0 },
  'negative-mild': { key: 'negative-mild', delta: 0.015 },
  'negative-strong': { key: 'negative-strong', delta: 0.03 },
};

const CHECKPOINTS = {
  marathon: {
    km: [
      { dist: 5, kind: 'split', code: '5k' },
      { dist: 10, kind: 'split', code: '10k' },
      { dist: 21.0975, kind: 'half', code: 'half' },
      { dist: 30, kind: 'split', code: '30k' },
      { dist: 35, kind: 'split', code: '35k' },
      { dist: 40, kind: 'split', code: '40k' },
      { dist: 42.195, kind: 'finish', code: 'finish' },
    ],
    mi: [
      { dist: 5, kind: 'split', code: '5mi' },
      { dist: 10, kind: 'split', code: '10mi' },
      { dist: 13.109379, kind: 'half', code: 'half' },
      { dist: 20, kind: 'split', code: '20mi' },
      { dist: 26.218757, kind: 'finish', code: 'finish' },
    ],
  },
  half: {
    km: [
      { dist: 5, kind: 'split', code: '5k' },
      { dist: 10, kind: 'split', code: '10k' },
      { dist: 15, kind: 'split', code: '15k' },
      { dist: 21.0975, kind: 'finish', code: 'finish' },
    ],
    mi: [
      { dist: 3, kind: 'split', code: '3mi' },
      { dist: 6.213712, kind: 'split', code: '10k' },
      { dist: 10, kind: 'split', code: '10mi' },
      { dist: 13.109379, kind: 'finish', code: 'finish' },
    ],
  },
  '10k': {
    km: [
      { dist: 1, kind: 'split', code: '1k' },
      { dist: 3, kind: 'split', code: '3k' },
      { dist: 5, kind: 'half', code: 'half' },
      { dist: 8, kind: 'split', code: '8k' },
      { dist: 10, kind: 'finish', code: 'finish' },
    ],
    mi: [
      { dist: 1, kind: 'split', code: '1mi' },
      { dist: 3.106856, kind: 'half', code: 'half' },
      { dist: 5, kind: 'split', code: '5mi' },
      { dist: 6.213712, kind: 'finish', code: 'finish' },
    ],
  },
  '5k': {
    km: [
      { dist: 1, kind: 'split', code: '1k' },
      { dist: 2.5, kind: 'half', code: 'half' },
      { dist: 4, kind: 'split', code: '4k' },
      { dist: 5, kind: 'finish', code: 'finish' },
    ],
    mi: [
      { dist: 1, kind: 'split', code: '1mi' },
      { dist: 1.553428, kind: 'half', code: 'half' },
      { dist: 2, kind: 'split', code: '2mi' },
      { dist: 3.106856, kind: 'finish', code: 'finish' },
    ],
  },
};

export function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.round(totalSeconds));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  const pad = (n) => String(n).padStart(2, '0');
  if (hours > 0) {
    return `${hours}:${pad(minutes)}:${pad(seconds)}`;
  }
  return `${pad(minutes)}:${pad(seconds)}`;
}

export function formatPaceSeconds(secPerUnit) {
  const safe = Math.max(0, Math.round(secPerUnit));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}'${String(seconds).padStart(2, '0')}"`;
}

function roundWithExactSum(rawValues, targetSum) {
  const floors = rawValues.map((v) => Math.floor(v));
  let remainder = Math.round(targetSum) - floors.reduce((sum, v) => sum + v, 0);
  const order = rawValues
    .map((v, idx) => ({ idx, frac: v - floors[idx] }))
    .sort((a, b) => b.frac - a.frac);

  const result = [...floors];
  for (let i = 0; i < order.length && remainder > 0; i += 1) {
    result[order[i].idx] += 1;
    remainder -= 1;
  }
  return result;
}

export function calculatePaceSplits({
  raceKey = 'marathon',
  totalSeconds,
  unit = 'km',
  strategy = 'even',
} = {}) {
  const preset = RACE_PRESETS[raceKey];
  const strat = PACING_STRATEGIES[strategy];
  const secs = Number(totalSeconds);

  if (!preset || !strat || (unit !== 'km' && unit !== 'mi')) {
    return null;
  }
  if (!Number.isInteger(secs) || secs < 300 || secs > 36000) {
    return null;
  }

  const totalDist = unit === 'mi' ? preset.mi : preset.km;
  const wholeUnits = Math.floor(totalDist);
  const remainder = totalDist - wholeUnits;

  const segments = [];
  for (let i = 0; i < wholeUnits; i += 1) {
    segments.push({ index: i + 1, startDist: i, endDist: i + 1, length: 1, isPartial: false });
  }
  if (remainder > 0.001) {
    segments.push({
      index: wholeUnits + 1,
      startDist: wholeUnits,
      endDist: totalDist,
      length: remainder,
      isPartial: true,
    });
  }

  const rawWeights = segments.map((seg) => {
    const midFrac = (seg.startDist + seg.length / 2) / totalDist;
    return seg.length * (1 + strat.delta * (1 - 2 * midFrac));
  });
  const weightSum = rawWeights.reduce((acc, w) => acc + w, 0);
  const rawDurations = rawWeights.map((w) => (secs * w) / weightSum);
  const roundedDurations = roundWithExactSum(rawDurations, secs);

  let cumulative = 0;
  let rawCumulative = 0;
  const splits = segments.map((seg, idx) => {
    const duration = roundedDurations[idx];
    const rawDur = rawDurations[idx];
    cumulative += duration;
    rawCumulative += rawDur;
    const paceSec = rawDur / seg.length;
    return {
      index: seg.index,
      startDist: seg.startDist,
      endDist: seg.endDist,
      length: seg.length,
      isPartial: seg.isPartial,
      splitSeconds: duration,
      paceSeconds: Math.round(paceSec),
      cumulativeSeconds: cumulative,
      rawStartCumulative: rawCumulative - rawDur,
      rawEndCumulative: rawCumulative,
    };
  });

  const elapsedAt = (targetDist) => {
    if (targetDist <= 0) return 0;
    if (targetDist >= totalDist) return secs;
    for (const s of splits) {
      if (targetDist <= s.endDist + 1e-6) {
        const ratio = (targetDist - s.startDist) / s.length;
        return s.rawStartCumulative + ratio * (s.rawEndCumulative - s.rawStartCumulative);
      }
    }
    return secs;
  };

  const firstHalfSeconds = Math.round(elapsedAt(totalDist / 2));
  const secondHalfSeconds = secs - firstHalfSeconds;

  const checkpointDefs = CHECKPOINTS[raceKey]?.[unit] || [];
  const checkpoints = checkpointDefs.map((cp) => ({
    ...cp,
    elapsedSeconds: cp.code === 'finish' ? secs : Math.round(elapsedAt(cp.dist)),
  }));

  return {
    raceKey,
    unit,
    strategy,
    totalSeconds: secs,
    totalDist,
    avgPaceKm: secs / preset.km,
    avgPaceMi: secs / preset.mi,
    speedKmh: (preset.km / secs) * 3600,
    speedMph: (preset.mi / secs) * 3600,
    firstHalfSeconds,
    secondHalfSeconds,
    checkpoints,
    splits,
  };
}

export const MARATHON_CHART_GOALS = [
  2 * 3600 + 10 * 60,
  2 * 3600 + 30 * 60,
  2 * 3600 + 45 * 60,
  3 * 3600,
  3 * 3600 + 5 * 60,
  3 * 3600 + 10 * 60,
  3 * 3600 + 15 * 60,
  3 * 3600 + 20 * 60,
  3 * 3600 + 25 * 60,
  3 * 3600 + 30 * 60,
  3 * 3600 + 40 * 60,
  3 * 3600 + 45 * 60,
  3 * 3600 + 50 * 60,
  4 * 3600,
  4 * 3600 + 15 * 60,
  4 * 3600 + 30 * 60,
  4 * 3600 + 45 * 60,
  5 * 3600,
];

export function getMarathonPaceChart() {
  const marathonKm = RACE_PRESETS.marathon.km;
  const marathonMi = RACE_PRESETS.marathon.mi;

  return MARATHON_CHART_GOALS.map((goalSeconds) => ({
    goalSeconds,
    finishTime: formatClock(goalSeconds),
    paceMi: formatPaceSeconds(goalSeconds / marathonMi),
    paceKm: formatPaceSeconds(goalSeconds / marathonKm),
    halfTime: formatClock(goalSeconds / 2),
    split20Mi: formatClock((goalSeconds / marathonMi) * 20),
    split30Km: formatClock((goalSeconds / marathonKm) * 30),
  }));
}
