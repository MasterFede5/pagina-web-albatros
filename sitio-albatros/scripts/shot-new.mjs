import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const settle = async (ms = 1200) => { try { await p.evaluate(() => document.fonts && document.fonts.ready); } catch {} try { await p.waitForLoadState('networkidle', { timeout: 6000 }); } catch {} await p.waitForTimeout(ms); };

// Héroe: colores nuevos + constelación + albatros congelado a media trayectoria
await p.goto(BASE + '/', { waitUntil: 'load' });
await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}.fx-albatross{animation-delay:-9s!important;animation-play-state:paused!important}' });
await settle(1400);
await p.mouse.move(980, 360); await p.waitForTimeout(500); // activa parallax de la constelación
await p.screenshot({ path: 'shots/new-hero.png' });
console.log('✓ new-hero');

// Tour mejorado (segmentos + miniaturas + parallax)
await p.click('[data-tour-open]');
await p.waitForTimeout(1600);
await p.mouse.move(520, 420); await p.waitForTimeout(400);
await p.screenshot({ path: 'shots/new-tour.png' });
console.log('✓ new-tour');
// avanza un par de capítulos para ver progreso/rail
await p.click('[data-tour-next]'); await p.waitForTimeout(900);
await p.click('[data-tour-next]'); await p.waitForTimeout(1100);
await p.screenshot({ path: 'shots/new-tour2.png' });
console.log('✓ new-tour2');

await b.close();
console.log('LISTO');
