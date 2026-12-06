export const HR_ZONE_BOUNDS = [
  { id: 'aerobic', index: 1, minPct: 0.59, maxPct: 0.74, color: '#6b9ac4' },
  { id: 'moderate', index: 2, minPct: 0.74, maxPct: 0.84, color: '#58a885' },
  { id: 'threshold', index: 3, minPct: 0.84, maxPct: 0.88, color: '#d98a3c' },
  { id: 'interval', index: 4, minPct: 0.88, maxPct: 0.95, color: '#d45f57' },
  { id: 'speed', index: 5, minPct: 0.95, maxPct: 1.0, color: '#8172ad' },
];

export function estimateMaxHeartRate(age) {
  const num = Number(age);
  if (!Number.isInteger(num) || num < 12 || num > 95) {
    return null;
  }
  return {
    tanaka: Math.round(208 - 0.7 * num),
    fox: Math.round(220 - num),
  };
}

export function calculateHeartRateZones({ maxHr, restHr, method = 'karvonen' } = {}) {
  const max = Number(maxHr);
  const rest = Number(restHr);

  if (!Number.isInteger(max) || max < 120 || max > 230) {
    return null;
  }

  if (method !== 'karvonen' && method !== 'mhr') {
    return null;
  }

  if (method === 'karvonen') {
    if (!Number.isInteger(rest) || rest < 30 || rest > 120 || max - rest < 30) {
      return null;
    }
  }

  const reserve = Number.isInteger(rest) ? max - rest : null;

  const boundary = (pct) => {
    if (method === 'karvonen') {
      return rest + Math.trunc((max - rest) * pct);
    }
    return Math.round(max * pct);
  };

  const zones = HR_ZONE_BOUNDS.map((zone) => ({
    ...zone,
    minBpm: boundary(zone.minPct),
    maxBpm: zone.maxPct >= 1 ? max : boundary(zone.maxPct),
  }));

  return {
    method,
    maxHr: max,
    restHr: method === 'karvonen' ? rest : Number.isInteger(rest) ? rest : null,
    reserve,
    zones,
  };
}
