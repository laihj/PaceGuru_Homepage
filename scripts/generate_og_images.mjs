import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const CHROME_PATH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function toDataUri(filePath, mimeType) {
  const bytes = fs.readFileSync(filePath);
  return `data:${mimeType};base64,${bytes.toString('base64')}`;
}

const fontDataUri = toDataUri(path.join(ROOT, 'src/app/fonts/GeistVF.woff'), 'font/woff');
const iconDataUri = toDataUri(path.join(ROOT, 'public/pageguru.png'), 'image/png');

const CARDS = [
  {
    id: 'en',
    output: path.join(ROOT, 'public/ograph.png'),
    screenshots: {
      home: path.join(ROOT, 'public/images/screenshots/en/home.png'),
      sync: path.join(ROOT, 'public/images/screenshots/en/sync.png'),
      watch: path.join(ROOT, 'public/images/screenshots/en/home-watch.png'),
    },
    badge: 'Apple Watch & iPhone',
    headlineLines: ['The Training Brain', 'for Apple Watch.'],
    headlineSize: 50,
    headlineLineHeight: 1.08,
    subtitle: 'Training load, native WorkoutKit intervals, and 5-track post-run analysis—built for Apple Health.',
    pills: ['VDOT & Zones', 'WorkoutKit Sync', '5-Track Charts'],
  },
  {
    id: 'zh',
    output: path.join(ROOT, 'public/ograph-zh.png'),
    screenshots: {
      home: path.join(ROOT, 'public/images/screenshots/zh/home.png'),
      sync: path.join(ROOT, 'public/images/screenshots/zh/sync.png'),
      watch: path.join(ROOT, 'public/images/screenshots/zh/home-watch.png'),
    },
    badge: 'Apple Watch · iPhone',
    headlineLines: ['给 Apple Watch，', '补上最懂跑步的那一半'],
    headlineSize: 42,
    headlineLineHeight: 1.22,
    subtitle: '直连 Apple 健康，无需注册。疲劳恢复、课表推表与五轨联动复盘一站搞定。',
    pills: ['VDOT 与心率区间', '课表一键推表', '五轨联动图表'],
  },
  {
    id: 'ja',
    output: path.join(ROOT, 'public/ograph-ja.png'),
    screenshots: {
      home: path.join(ROOT, 'public/images/screenshots/en/home.png'),
      sync: path.join(ROOT, 'public/images/screenshots/en/sync.png'),
      watch: path.join(ROOT, 'public/images/screenshots/en/home-watch.png'),
    },
    badge: 'Apple Watch & iPhone',
    headlineLines: ['Apple Watch に、', '本格的なラン頭脳を。'],
    headlineSize: 41,
    headlineLineHeight: 1.22,
    subtitle: 'Appleヘルスケア直結・登録不要。疲労回復、Watch同期ワークアウト、5軸分析まで。',
    pills: ['VDOT・心拍ゾーン', 'Watchワークアウト同期', '5軸連動チャート'],
  },
];

function buildHtml(card) {
  const homeUri = toDataUri(card.screenshots.home, 'image/png');
  const syncUri = toDataUri(card.screenshots.sync, 'image/png');
  const watchUri = toDataUri(card.screenshots.watch, 'image/png');

  return `<!doctype html>
<html lang="${card.id}">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'GeistVF';
    src: url('${fontDataUri}') format('woff');
    font-weight: 100 900;
    font-style: normal;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #0a0a0a;
    color: #ffffff;
    font-family: 'GeistVF', -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans", "Noto Sans JP", sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  .stage {
    position: relative;
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #0a0a0a;
  }

  /* Subtle background grid */
  .grid-overlay {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse 90% 90% at 62% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 70%, transparent 100%);
    -webkit-mask-image: radial-gradient(ellipse 90% 90% at 62% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 70%, transparent 100%);
    pointer-events: none;
  }

  /* Atmospheric purple & indigo glows */
  .glow-primary {
    position: absolute;
    width: 620px;
    height: 620px;
    right: -40px;
    top: -40px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(129, 114, 173, 0.34) 0%, rgba(129, 114, 173, 0.12) 45%, transparent 72%);
    filter: blur(28px);
    pointer-events: none;
  }

  .glow-secondary {
    position: absolute;
    width: 480px;
    height: 480px;
    left: -120px;
    top: -120px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(79, 70, 229, 0.18) 0%, rgba(129, 114, 173, 0.08) 45%, transparent 72%);
    filter: blur(36px);
    pointer-events: none;
  }

  .glow-bottom {
    position: absolute;
    width: 520px;
    height: 360px;
    right: 140px;
    bottom: -140px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(129, 114, 173, 0.22) 0%, transparent 70%);
    filter: blur(32px);
    pointer-events: none;
  }

  /* Subtle inset border */
  .frame-border {
    position: absolute;
    inset: 0;
    border: 1px solid rgba(255, 255, 255, 0.07);
    pointer-events: none;
    z-index: 50;
  }

  /* Left copy column */
  .copy {
    position: relative;
    z-index: 20;
    width: 630px;
    height: 630px;
    padding: 54px 0 46px 64px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }

  .brand-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .brand-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(255, 255, 255, 0.14);
    flex-shrink: 0;
  }

  .brand-name {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: #ffffff;
  }

  .badge {
    margin-left: 4px;
    display: inline-flex;
    align-items: center;
    padding: 6px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.16);
    color: #d4d4d8;
    font-size: 13px;
    font-weight: 600;
    white-space: nowrap;
  }

  .hero-block {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  .headline {
    font-size: ${card.headlineSize}px;
    line-height: ${card.headlineLineHeight};
    font-weight: 900;
    letter-spacing: -0.03em;
    color: #ffffff;
  }

  .headline-line {
    display: block;
    white-space: nowrap;
  }

  .subtitle {
    font-size: 18px;
    line-height: 1.55;
    color: #a1a1aa;
    max-width: 520px;
    font-weight: 450;
  }

  .pills {
    display: flex;
    flex-wrap: nowrap;
    gap: 10px;
    margin-top: 4px;
  }

  .pill {
    background: rgba(129, 114, 173, 0.16);
    border: 1px solid rgba(129, 114, 173, 0.38);
    color: #d7cde9;
    font-size: 13.5px;
    font-weight: 600;
    padding: 7px 14px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .footer-domain {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.02em;
    color: #9f92c7;
  }

  /* Right device composition */
  .devices {
    position: absolute;
    top: 0;
    right: 0;
    width: 580px;
    height: 630px;
    z-index: 15;
    pointer-events: none;
  }

  .phone-secondary {
    position: absolute;
    width: 248px;
    height: 536px;
    top: 66px;
    right: 24px;
    transform: rotate(7deg);
    background: linear-gradient(180deg, #4b5563 0%, #1f2937 100%);
    border-radius: 40px;
    padding: 6px;
    border: 1px solid rgba(255, 255, 255, 0.14);
    box-shadow: 0 30px 70px rgba(0, 0, 0, 0.75);
    z-index: 10;
  }

  .phone-secondary-screen {
    width: 100%;
    height: 100%;
    background: #111827;
    border-radius: 34px;
    overflow: hidden;
  }

  .phone-primary {
    position: absolute;
    width: 312px;
    height: 676px;
    top: 56px;
    right: 176px;
    transform: rotate(-2deg);
    background: linear-gradient(180deg, #4b5563 0%, #1f2937 100%);
    border-radius: 48px;
    padding: 6px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 32px 80px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.12);
    z-index: 20;
  }

  .phone-primary-screen {
    width: 100%;
    height: 100%;
    background: #111827;
    border-radius: 42px;
    overflow: hidden;
  }

  .phone-secondary-screen img,
  .phone-primary-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .watch {
    position: absolute;
    width: 158px;
    height: 194px;
    bottom: 24px;
    right: 112px;
    transform: rotate(6deg);
    background: linear-gradient(180deg, #4b5563 0%, #1f2937 100%);
    border-radius: 40px;
    padding: 5px;
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 24px 55px rgba(0, 0, 0, 0.85);
    z-index: 30;
  }

  .watch-crown {
    position: absolute;
    right: -6px;
    top: 38px;
    width: 6px;
    height: 28px;
    border-radius: 0 5px 5px 0;
    background: #374151;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .watch-btn {
    position: absolute;
    right: -6px;
    top: 76px;
    width: 6px;
    height: 16px;
    border-radius: 0 5px 5px 0;
    background: #374151;
    border: 1px solid rgba(255, 255, 255, 0.2);
  }

  .watch-screen {
    width: 100%;
    height: 100%;
    background: #0a0a0a;
    border-radius: 35px;
    overflow: hidden;
  }

  .watch-screen img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
</style>
</head>
<body>
  <div class="stage">
    <div class="grid-overlay"></div>
    <div class="glow-primary"></div>
    <div class="glow-secondary"></div>
    <div class="glow-bottom"></div>

    <div class="copy">
      <div class="brand-row">
        <img class="brand-icon" src="${iconDataUri}" alt="PaceGuru" />
        <span class="brand-name">PaceGuru</span>
        <span class="badge">${card.badge}</span>
      </div>

      <div class="hero-block">
        <h1 class="headline">
          ${card.headlineLines.map((line) => `<span class="headline-line">${line}</span>`).join('')}
        </h1>
        <p class="subtitle">${card.subtitle}</p>
        <div class="pills">
          ${card.pills.map((pill) => `<span class="pill">${pill}</span>`).join('')}
        </div>
      </div>

      <div class="footer-domain">paceguru.app</div>
    </div>

    <div class="devices">
      <div class="phone-secondary">
        <div class="phone-secondary-screen">
          <img src="${syncUri}" alt="Sync Charts" />
        </div>
      </div>

      <div class="phone-primary">
        <div class="phone-primary-screen">
          <img src="${homeUri}" alt="PaceGuru Home" />
        </div>
      </div>

      <div class="watch">
        <div class="watch-crown"></div>
        <div class="watch-btn"></div>
        <div class="watch-screen">
          <img src="${watchUri}" alt="Apple Watch" />
        </div>
      </div>
    </div>

    <div class="frame-border"></div>
  </div>
</body>
</html>`;
}

function getDimensions(imgPath) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', imgPath], { encoding: 'utf8' });
  const w = Number(out.match(/pixelWidth:\s*(\d+)/)?.[1] || 0);
  const h = Number(out.match(/pixelHeight:\s*(\d+)/)?.[1] || 0);
  return { w, h };
}

for (const card of CARDS) {
  const htmlPath = `/tmp/paceguru-og-${card.id}.html`;
  const rawPngPath = `/tmp/paceguru-og-${card.id}-2x.png`;

  fs.writeFileSync(htmlPath, buildHtml(card), 'utf8');

  execFileSync(CHROME_PATH, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--window-size=1200,630',
    '--force-device-scale-factor=2',
    `--screenshot=${rawPngPath}`,
    `file://${htmlPath}`,
  ], { stdio: 'ignore' });

  const { w, h } = getDimensions(rawPngPath);
  if (w !== 2400 || h !== 1260) {
    execFileSync('sips', ['--cropOffset', '0', '0', '-c', '1260', '2400', rawPngPath], { stdio: 'ignore' });
  }

  execFileSync('sips', ['-z', '630', '1200', rawPngPath, '--out', card.output], { stdio: 'ignore' });

  fs.rmSync(htmlPath, { force: true });
  fs.rmSync(rawPngPath, { force: true });

  const finalDims = getDimensions(card.output);
  console.log(`Generated ${path.relative(ROOT, card.output)}: ${finalDims.w}x${finalDims.h}`);
}
