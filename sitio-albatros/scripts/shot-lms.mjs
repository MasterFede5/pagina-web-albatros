import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();

// CAMPUS VIRTUAL (React via Babel standalone) — esperar a que monte
await p.goto(BASE + '/campus/', { waitUntil: 'load' });
try { await p.waitForSelector('.home, .topbar', { timeout: 18000 }); } catch (e) { console.log('warn: no montó .home', e.message); }
await p.waitForTimeout(2500);
await p.screenshot({ path: 'shots/lms-home.png' });
console.log('✓ lms-home');

// FLIGHT seq en portada
await p.goto(BASE + '/', { waitUntil: 'load' });
try { await p.waitForLoadState('networkidle', { timeout: 8000 }); } catch {}
await p.evaluate(() => { const s = document.querySelector('.seq'); if (s) window.scrollTo(0, s.offsetTop + (s.offsetHeight - innerHeight) * 0.5); });
await p.waitForTimeout(2200);
await p.screenshot({ path: 'shots/flight-home.png' });
console.log('✓ flight-home');

await b.close();
console.log('LISTO');
