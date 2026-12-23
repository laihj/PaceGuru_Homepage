import assert from 'node:assert/strict';
import test from 'node:test';
import { getVdotTrainingPaces, generateDaniels2QPlan, getWeekDateRange } from '../src/lib/daniels-2q.js';
import { daniels2QLanguageAlternates, getDaniels2QJsonLd, getDaniels2QMetadata } from '../src/lib/daniels-2q-seo.js';

test('getVdotTrainingPaces orders zones strictly from fastest (R) to slowest (E_slow)', () => {
  const paces = getVdotTrainingPaces(50);
  assert.ok(paces);
  assert.equal(paces.vdot, 50);
  assert.equal(paces.marathonFinishTime, '3:10:49');
  assert.ok(paces.repetition.kmSec < paces.interval.kmSec);
  assert.ok(paces.interval.kmSec < paces.threshold.kmSec);
  assert.ok(paces.threshold.kmSec < paces.marathon.kmSec);
  assert.ok(paces.marathon.kmSec < paces.easyFast.kmSec);
  assert.ok(paces.easyFast.kmSec < paces.easySlow.kmSec);
  assert.equal(getVdotTrainingPaces(10), null);
  assert.equal(getVdotTrainingPaces(95), null);
});

test('generateDaniels2QPlan builds 18 weeks and conserves Q1 + Q2 + Easy pool', () => {
  for (const unit of ['mi', 'km']) {
    const peak = unit === 'mi' ? 55 : 90;
    const plan = generateDaniels2QPlan({ vdot: 50, peakMileage: peak, unit, runDays: 5 });
    assert.ok(plan);
    assert.equal(plan.weeks.length, 18);

    for (const week of plan.weeks.slice(0, 17)) {
      const sum = Math.round((week.q1.totalDistance + week.q2.totalDistance + week.easyPool) * 2) / 2;
      assert.equal(sum, week.weeklyTarget, `Week ${week.week} (${unit}) should conserve total distance`);

      const easySplitSum = Math.round(week.suggestedEasyRuns.reduce((a, b) => a + b, 0) * 2) / 2;
      assert.equal(easySplitSum, week.easyPool, `Week ${week.week} (${unit}) easy split should sum to easyPool`);
      assert.ok(week.suggestedEasyRuns.length <= 3);
    }

    const raceWeek = plan.weeks[17];
    assert.equal(raceWeek.isRaceWeek, true);
    assert.equal(raceWeek.q1.totalDistance, unit === 'mi' ? 26.2 : 42.2);

    const week1 = plan.weeks[0];
    assert.equal(week1.q1.titleKey, 'longAerobicBase');
    assert.ok(week1.q1.segments.every((seg) => seg.zone === 'E'));
    assert.ok(week1.q2.segments.some((seg) => seg.zone === 'T'));
  }
});

test('getWeekDateRange computes exact UTC 18-week calendar windows from race date', () => {
  const w18 = getWeekDateRange('2026-10-18', 18);
  assert.deepEqual(w18, {
    startIso: '2026-10-12',
    endIso: '2026-10-18',
    raceIso: '2026-10-18',
  });

  const w1 = getWeekDateRange('2026-10-18', 1);
  assert.deepEqual(w1, {
    startIso: '2026-06-15',
    endIso: '2026-06-21',
    raceIso: '2026-10-18',
  });

  assert.equal(getWeekDateRange('', 1), null);
  assert.equal(getWeekDateRange('2026-02-30', 1), null);
});

test('daniels-2q-seo generates valid canonicals, hreflang alternates, and JSON-LD schemas', () => {
  const alternates = daniels2QLanguageAlternates();
  assert.equal(alternates['zh-CN'], 'https://paceguru.app/tools/daniels-2q/zh');
  assert.equal(alternates.ja, 'https://paceguru.app/tools/daniels-2q/ja');
  assert.equal(alternates['x-default'], 'https://paceguru.app/tools/daniels-2q/en');

  const metaEn = getDaniels2QMetadata('en');
  assert.equal(metaEn.alternates.canonical, 'https://paceguru.app/tools/daniels-2q/en');

  const schemas = getDaniels2QJsonLd('en');
  assert.deepEqual(
    schemas.map((s) => s['@type']),
    ['WebApplication', 'FAQPage', 'BreadcrumbList'],
  );
  assert.equal(schemas[1].mainEntity.length, 4);
});
