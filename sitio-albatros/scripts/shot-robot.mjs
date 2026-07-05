import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();

// ROBOT (esperar carga de frames)
await p.goto(BASE + '/albatros-robot', { waitUntil: 'load' });
try { await p.waitForLoadState('networkidle', { timeout: 15000 }); } catch {}
await p.waitForTimeout(1500);
const fracs = [[0.08, 'a'], [0.5, 'b'], [0.91, 'c']];
for (const [f, tag] of fracs) {
  await p.evaluate((fr) => window.scrollTo(0, (document.body.scrollHeight - innerHeight) * fr), f);
  await p.waitForTimeout(1400);
  await p.screenshot({ path: `shots/robot-${tag}.png` });
  console.log('✓ robot-' + tag);
}

// AVE atenuada en el héroe (congelada a media trayectoria)
await p.goto(BASE + '/', { waitUntil: 'load' });
await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}.fx-albatross{animation-play-state:paused!important;animation-delay:-7s,-.3s!important}' });
try { await p.evaluate(() => document.fonts && document.fonts.ready); } catch {}
await p.waitForTimeout(1400);
await p.mouse.move(820, 360); await p.mouse.move(860, 380, { steps: 6 }); await p.waitForTimeout(300);
await p.screenshot({ path: 'shots/bird-atenuado.png' });
console.log('✓ bird-atenuado');

await b.close();
console.log('LISTO');
