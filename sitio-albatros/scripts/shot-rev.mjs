import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();

async function settle(ms = 1400) {
  try { await p.evaluate(() => document.fonts && document.fonts.ready); } catch {}
  try { await p.waitForLoadState('networkidle', { timeout: 7000 }); } catch {}
  await p.waitForTimeout(ms);
}
async function scrollFrac(f) { await p.evaluate((fr) => window.scrollTo(0, (document.body.scrollHeight - window.innerHeight) * fr), f); await p.waitForTimeout(1300); }

// MATERIAS
await p.goto(BASE + '/materias', { waitUntil: 'load' });
await settle();
await p.screenshot({ path: 'shots/rev-materias-0.png' });
console.log('✓ rev-materias-0');
await scrollFrac(0.42);
await p.screenshot({ path: 'shots/rev-materias-mid.png' });
console.log('✓ rev-materias-mid');
await scrollFrac(0.86);
await p.screenshot({ path: 'shots/rev-materias-end.png' });
console.log('✓ rev-materias-end');

// DIRECCIÓN (en /nosotros)
await p.goto(BASE + '/nosotros', { waitUntil: 'load' });
await settle(900);
await p.evaluate(() => { const el = document.getElementById('rev-direccion'); if (el) window.scrollTo(0, el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.5); });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/rev-direccion.png' });
console.log('✓ rev-direccion');

await b.close();
console.log('LISTO');
