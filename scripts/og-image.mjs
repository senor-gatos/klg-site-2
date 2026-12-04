// Regenerates static/og-image.png, the 1200x630 link-preview image.
// Run from the repo root: npm run og-image   (uses Microsoft Edge via playwright-core)
// Edit the colours and text below if the brand option or hero line changes.
import { chromium } from 'playwright-core';
import { pathToFileURL } from 'node:url';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const repo = process.cwd();
const out = 'static/og-image.png';
const f = (p) => pathToFileURL(join(repo, p)).href;
const html = `<!doctype html><html><head><style>
@font-face { font-family: 'Serif'; src: url('${f('node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2')}'); font-weight: 200 900; }
@font-face { font-family: 'Sans'; src: url('${f('node_modules/@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2')}'); font-weight: 100 900; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #faf9f6; display: flex; align-items: center; gap: 72px; padding: 0 96px; font-family: 'Sans'; color: #1c2430; position: relative; overflow: hidden; }
body::after { content: ''; position: absolute; inset: auto 0 0 0; height: 14px; background: #202046; }
.glow { position: absolute; inset: -200px -200px auto auto; width: 700px; height: 700px; border-radius: 50%; background: radial-gradient(#eeeef4, transparent 70%); }
img { height: 360px; position: relative; }
.text { position: relative; }
.name { font-family: 'Serif'; font-weight: 600; font-size: 64px; line-height: 1.05; color: #202046; letter-spacing: -0.01em; }
.rule { width: 72px; height: 3px; background: #9a7440; margin: 32px 0; }
.tag { font-size: 30px; line-height: 1.4; color: #4a5566; max-width: 620px; }
.meta { margin-top: 28px; font-size: 22px; color: #202046; font-weight: 600; letter-spacing: 0.02em; }
</style></head><body><div class="glow"></div>
<img src="${f('src/lib/images/logo-no-background.svg')}" alt="">
<div class="text"><div class="name">The Katz Law Group</div><div class="rule"></div>
<div class="tag">Over 20 years guiding individuals and companies through U.S. immigration.</div>
<div class="meta">New York–based · English &amp; Hebrew</div></div>
</body></html>`;
const b = await chromium.launch({ channel: 'msedge' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
const tmp = join(tmpdir(), 'klg-og-image.html');
writeFileSync(tmp, html);
await p.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
await p.screenshot({ path: out });
await b.close();
