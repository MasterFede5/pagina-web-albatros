import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const settle = async (ms = 1300) => { try { await p.evaluate(() => document.fonts && document.fonts.ready); } catch {} try { await p.waitForLoadState('networkidle', { timeout: 6000 }); } catch {} await p.waitForTimeout(ms); };

// Constelación reactiva: mover el ratón al centro y capturar la "burbuja" + líneas
await p.goto(BASE + '/', { waitUntil: 'load' });
await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}.fx-albatross{display:none!important}' });
await settle(1200);
await p.mouse.move(720, 360); await p.waitForTimeout(120);
await p.mouse.move(760, 380, { steps: 8 }); await p.waitForTimeout(350);
await p.screenshot({ path: 'shots/v2-constelacion.png' });
console.log('✓ v2-constelacion');

// Materias: una de las nuevas (Natación ~ índice 11 de 15 -> frac ~ 11/14=0.786)
await p.goto(BASE + '/materias', { waitUntil: 'load' });
await settle(1400);
await p.evaluate(() => window.scrollTo(0, (document.body.scrollHeight - innerHeight) * (11 / 14)));
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/v2-materias-natacion.png' });
console.log('✓ v2-materias-natacion');
await p.evaluate(() => window.scrollTo(0, (document.body.scrollHeight - innerHeight) * (13 / 14)));
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/v2-materias-danza.png' });
console.log('✓ v2-materias-danza');

await b.close();
console.log('LISTO');
