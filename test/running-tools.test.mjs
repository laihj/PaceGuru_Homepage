import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateHeartRateZones, estimateMaxHeartRate } from '../src/lib/heart-rate-zones.js';
import { calculatePaceSplits, formatClock, formatPaceSeconds, getMarathonPaceChart } from '../src/lib/pace-splits.js';
import { TOOL_SLUGS, getToolCopy, getToolJsonLd, getToolMetadata, toolLanguageAlternates } from '../src/lib/tools-seo.js';

test('Karvonen heart rate zones match PaceGuru iOS HeartRate.swift boundaries', () => {
  const result = calculateHeartRateZones({ maxHr: 184, restHr: 46, method: 'karvonen' });
  assert.ok(result);
  assert.equal(result.reserve, 138);
  assert.deepEqual(
    result.zones.map((z) => [z.minBpm, z.maxBpm]),
    [
      [127, 148],
      [148, 161],
      [161, 167],
      [167, 177],
      [177, 184],
    ],
  );
});

test('%MHR mode, age estimator, and invalid heart rate validation', () => {
  const mhrResult = calculateHeartRateZones({ maxHr: 190, restHr: NaN, method: 'mhr' });
  assert.ok(mhrResult);
  assert.equal(mhrResult.zones[0].minBpm, 112);
  assert.equal(mhrResult.zones[4].maxBpm, 190);

  assert.deepEqual(estimateMaxHeartRate(30), { tanaka: 187, fox: 190 });
  assert.equal(estimateMaxHeartRate(5), null);
  assert.equal(calculateHeartRateZones({ maxHr: 150, restHr: 130, method: 'karvonen' }), null);
  assert.equal(calculateHeartRateZones({ maxHr: 260, restHr: 50, method: 'karvonen' }), null);
});

test('marathon pace splits conserve exact totalSeconds across strategies and units', () => {
  for (const raceKey of ['5k', '10k', 'half', 'marathon']) {
    for (const unit of ['km', 'mi']) {
      for (const strategy of ['even', 'negative-mild', 'negative-strong']) {
        const goalSeconds = raceKey === 'marathon' ? 12600 : raceKey === 'half' ? 6300 : raceKey === '10k' ? 3000 : 1500;
        const res = calculatePaceSplits({ raceKey, totalSeconds: goalSeconds, unit, strategy });
        assert.ok(res);
        const lastSplit = res.splits[res.splits.length - 1];
        assert.equal(lastSplit.cumulativeSeconds, goalSeconds);
        assert.equal(res.firstHalfSeconds + res.secondHalfSeconds, goalSeconds);
        assert.equal(res.checkpoints[res.checkpoints.length - 1].elapsedSeconds, goalSeconds);
        if (strategy !== 'even') {
          assert.ok(res.secondHalfSeconds < res.firstHalfSeconds);
        }
      }
    }
  }
  assert.equal(formatClock(12600), '3:30:00');
  assert.equal(formatPaceSeconds(299), "4'59\"");
});

test('tools-seo generates valid canonicals, hreflang alternates, and JSON-LD schemas', () => {
  for (const slug of [TOOL_SLUGS.hr, TOOL_SLUGS.splits]) {
    const alternates = toolLanguageAlternates(slug);
    assert.equal(alternates['zh-CN'], `https://paceguru.app/tools/${slug}/zh`);
    assert.equal(alternates.ja, `https://paceguru.app/tools/${slug}/ja`);
    assert.equal(alternates['x-default'], `https://paceguru.app/tools/${slug}/en`);

    const metaJa = getToolMetadata(slug, 'ja');
    assert.equal(metaJa.alternates.canonical, `https://paceguru.app/tools/${slug}/ja`);

    const schemas = getToolJsonLd(slug, 'zh');
    assert.deepEqual(
      schemas.map((s) => s['@type']),
      ['WebApplication', 'FAQPage', 'BreadcrumbList'],
    );
    assert.ok(schemas[1].mainEntity.length >= 4);
  }
});

test('getMarathonPaceChart returns 18 accurate reference targets from 2:10 to 5:00', () => {
  const chart = getMarathonPaceChart();
  assert.equal(chart.length, 18);

  const byFinish = Object.fromEntries(chart.map((row) => [row.finishTime, row]));
  assert.equal(byFinish['2:10:00'].paceMi, "4'57\"");
  assert.equal(byFinish['3:00:00'].paceMi, "6'52\"");
  assert.equal(byFinish['3:30:00'].paceMi, "8'01\"");
  assert.equal(byFinish['4:00:00'].paceMi, "9'09\"");
  assert.equal(byFinish['5:00:00'].paceKm, "7'07\"");

  for (const row of chart) {
    assert.equal(row.halfTime, formatClock(row.goalSeconds / 2));
  }
});

test('split table cumulative times match checkpoints exactly and stay internally consistent', () => {
  const resMi = calculatePaceSplits({ raceKey: 'marathon', totalSeconds: 12600, unit: 'mi', strategy: 'even' });
  assert.ok(resMi);
  assert.equal(formatClock(resMi.splits[4].cumulativeSeconds), '40:03');
  assert.equal(formatClock(resMi.splits[19].cumulativeSeconds), '2:40:11');

  for (const raceKey of ['5k', '10k', 'half', 'marathon']) {
    for (const unit of ['km', 'mi']) {
      for (const strategy of ['even', 'negative-mild', 'negative-strong']) {
        const goalSeconds = raceKey === 'marathon' ? 12600 : raceKey === 'half' ? 6300 : raceKey === '10k' ? 3000 : 1500;
        const res = calculatePaceSplits({ raceKey, totalSeconds: goalSeconds, unit, strategy });
        assert.ok(res);

        let runningSum = 0;
        for (const row of res.splits) {
          assert.ok(row.splitSeconds > 0);
          runningSum += row.splitSeconds;
          assert.equal(runningSum, row.cumulativeSeconds);
        }

        for (const cp of res.checkpoints) {
          if (cp.kind === 'split' && Number.isInteger(cp.dist)) {
            const matchingRow = res.splits.find((s) => !s.isPartial && s.index === cp.dist);
            assert.ok(matchingRow);
            assert.equal(
              matchingRow.cumulativeSeconds,
              cp.elapsedSeconds,
              `${raceKey} ${unit} ${strategy} checkpoint ${cp.code} should match split row`,
            );
          }
        }
      }
    }
  }
});

test('splits FAQ paces match marathon pace chart across locales', () => {
  const chart = Object.fromEntries(getMarathonPaceChart().map((row) => [row.finishTime, row]));
  for (const locale of ['en', 'zh', 'ja']) {
    const faqAnswer = getToolCopy(TOOL_SLUGS.splits, locale).faqs[0].a;
    for (const goal of ['3:00:00', '3:30:00', '4:00:00']) {
      assert.ok(faqAnswer.includes(`${chart[goal].paceKm}/km`), `${locale} FAQ missing ${goal} km pace`);
      assert.ok(faqAnswer.includes(`${chart[goal].paceMi}/mi`), `${locale} FAQ missing ${goal} mi pace`);
    }
  }
});
