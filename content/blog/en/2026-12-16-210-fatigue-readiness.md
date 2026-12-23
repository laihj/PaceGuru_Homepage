---
title: "PaceGuru 2.1.0: Teaching Fatigue to Listen to Your Body — Multi-Signal Readiness Fusion"
date: "2026-12-16 12:00:00"
excerpt: "PaceGuru 2.1.0 upgrades the fatigue and recovery model with 30-day personal baselines for resting heart rate, HRV, sleep, and sleeping wrist temperature—calibrating today's fatigue and your 8-day recovery curve with graceful degradation when data is missing, alongside refreshed run detail charts."
category: "Product Update"
topic: "fatigue-readiness"
tags:
  - "PaceGuru"
  - "Fatigue"
  - "Recovery"
  - "Readiness"
  - "Release"
related:
  - "2026-09-08-cross-training"
  - "2026-06-13-200-linked-chart"
---

> Training load tells you how hard you pushed. Readiness tells you how well your body actually absorbed it.
>
> In PaceGuru 2.1.0, our fatigue and recovery engine evolves beyond pure training-load math into a **multi-signal physiological Readiness model**—benchmarked strictly against your own 30-day baselines, sensitive to hidden strain, and engineered never to penalize you for skipping the watch overnight.

## 1. Why Training Load Alone Wasn't Enough

Earlier versions already brought running, cycling, swimming, and strength sessions (via sRPE) into a single fatigue timeline. Yet recovery never happens in a vacuum, and runners run into two classic mismatches all the time:

- **Light training week, heavy legs**: Mileage was modest, but two five-hour nights, an elevated morning resting heart rate, and a warmer sleeping wrist temperature tell a different story. A training-only ledger says "fresh," while your body is quietly strained.
- **Hard session, fast rebound**: After a tough tempo or long run, you sleep eight solid hours, HRV rebounds, and morning RHR stays flat. Your body is clearing fatigue faster than a fixed half-life decay curve assumes.

Version 2.1.0 closes that gap by letting your daily physiology inform both **today's fatigue score** and **how fast you recover over the next 8 days**.

## 2. Four Physiological Signals — Compared Only Against Your Own 30-Day Baseline

Absolute vitals vary wildly from runner to runner: one athlete's normal RHR sits at 45 bpm while another's is 62 bpm; one runner's HRV lives around 35 ms while another's hovers near 95 ms. Population averages miss the point, so 2.1.0 builds a rolling **30-day personal baseline** for each metric:

| Signal | Collection & Noise Filtering | 30-Day Personal Baseline & Thresholds |
|---|---|---|
| **Resting Heart Rate (RHR)** | Daily median of valid readings, prioritizing samples within the last 36 hours | Compared against your 30-day personal median and SD; elevated `≥ +2.5 bpm` (or `0.75 SD`) flags caution, `≥ +4 bpm` (or `1.25 SD`) marks strained |
| **HRV (SDNN)** | Prefers overnight/morning (`00:00–09:00`) median (falling back to full-day if needed), smoothed with `65%` today + `35%` recent 3-day mean | Uses your 30-day median and an adaptive personal CV band (clamped to `6%–18%`) to separate real drops from single-night noise |
| **Prior-Night Sleep** | Merges overlapping sleep intervals (preferring Apple Watch to prevent double-counting) and filters isolated naps outside the overnight window | Evaluated against your 30-day sleep baseline (clamped to `6.2–8.5 h`, falling back to `7.2 h` until 5 nights are logged) |
| **Sleeping Wrist Temperature** | Hidden quietly whenever steady so it never clutters your Home card | Surfaces only on upward shifts above your 30-day median: `≥ +0.28°C` triggers caution, `≥ +0.45°C` raises a red-flag warning |

## 3. Graceful Degradation: Skipping the Watch at Night Never Penalizes You

The biggest trap in multi-signal readiness scoring is punishing missing data. Plenty of runners only wear their watch to sleep every other night, or use an Apple Watch model without wrist temperature sensing. `ReadinessEvaluator` enforces a strict rule: **absent signals are skipped cleanly—never backfilled from stale days and never treated as zero**.

- **Independent scoring & dynamic reweighting**: Each signal is evaluated on its own merits, and only fresh, available signals contribute to the weighted readiness score.
- **Same-day strictness for sleep & temperature**: If last night has no sleep or wrist temperature entry, that dimension is omitted rather than dragging yesterday's numbers forward.
- **Seamless fallback**: When no physiological signals are available, the model falls back cleanly to the pure training-load fatigue curve.

## 4. Dual Calibration: Today's Fatigue (`Now`) + Your 8-Day Recovery Curve

Rather than introducing another conflicting score on top of fatigue, 2.1.0 feeds Readiness straight into the unified `0–10` fatigue curve (which already models continuous intra-half-day decay on a `log1p` scale):

1. **Bounded `Now` fatigue calibration**
   - When your vitals show strain, today's fatigue score rises smoothly (up to `+1.4`, or `+1.8` under a red-flag warning) to reflect the extra physiological cost.
   - When recovery signals are strong, fatigue eases proportionally against your active training load (up to `-0.75`, while never pushing a zero-load rest day below zero).
2. **8-day recovery speed adjustment**
   - Your forecast recovery rate scales dynamically between **`0.78×` (slower recovery under strain or red-flag alerts)** and **`1.12×` (faster recovery when well rested)**.
   - Any physiological strain adjustment decays exponentially over upcoming half-days so the `Now` point and 8-day curve stay continuous and monotonically decreasing—shared identically across the Home card and the Lock Screen fatigue widget.
3. **Red-flag protection**
   - Sleeping wrist temperature `≥ +0.45°C` or **2+ strained signals** trigger an explicit rest recommendation even if recent training load looks moderate.

## 5. Visible on Home & Shared with AI Coach

Numbers are only useful when you can inspect what drives them:

- **Tappable readiness chips on the Home fatigue card**: Each available signal appears as a concise status chip—tap any chip to jump directly to its **30-day trend detail chart** with personal baseline context.
- **Resting Heart Rate replaces the standalone Home HRV card**: RHR gives a steadier, easier-to-read daily anchor right on Home, while HRV remains fully integrated into Readiness fusion and accessible in trend details.
- **AI Coach awareness**: Post-run AI insights now receive your training load band, individual vital deltas against your 30-day baselines, and overall readiness state for more grounded recovery guidance.

## 6. Also in PaceGuru 2.1.0

- **Polished Run Detail Charts**: Refreshed Sync Charts entry card and interactions, smooth area gradients across pace, heart rate, cadence, elevation, and power curves, dynamic heart-rate Y-axis scaling, and faster first-open map warmup.
- **Everyday Reliability**: Smoother live in-app language switching, StoreKit 2 local entitlement fallback for reliable Pro purchases and restores, plus fixes for shoe mileage tracking and detail refresh.

---

PaceGuru 2.1.0 is available now on the App Store. Update today and let your fatigue and recovery forecast listen to both your training and your body: [Update PaceGuru 2.1.0 on the App Store](https://apps.apple.com/app/apple-store/id6468926049?pt=511549&ct=blog-210-fatigue&mt=8). New to PaceGuru? Read our [Apple Watch Training Load & Readiness guide](/training-load-apple-watch) to see how it compares with watchOS and Garmin.
