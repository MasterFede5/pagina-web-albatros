import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} } return await chromium.launch({ headless: true }); })();
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const p = await ctx.newPage();
const settle = async (ms = 1300) => { try { await p.evaluate(() => document.fonts && document.fonts.ready); } catch {} try { await p.waitForLoadState('networkidle', { timeout: 6000 }); } catch {} await p.waitForTimeout(ms); };

await p.goto(BASE + '/', { waitUntil: 'load' });
// congelar el albatros a media trayectoria (centro) y la telaraña reactiva
await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}.fx-albatross{animation-delay:-10s,-.2s!important;animation-play-state:paused!important}' });
await settle(1300);
await p.mouse.move(900, 380); await p.mouse.move(940, 400, { steps: 6 }); await p.waitForTimeout(350);
await p.screenshot({ path: 'shots/bird-hero.png' });
console.log('✓ bird-hero');

// Directoras: verificar Preescolar Tecno y Secundaria (swap)
await p.goto(BASE + '/nosotros', { waitUntil: 'load' });
await settle(900);
await p.evaluate(() => { const el = document.getElementById('rev-direccion'); if (el) window.scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * (2 / 4)); });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/bird-direccion-pretec.png' });
console.log('✓ direccion 2/4');
await p.evaluate(() => { const el = document.getElementById('rev-direccion'); if (el) window.scrollTo(0, el.offsetTop + (el.offsetHeight - innerHeight) * (4 / 4)); });
await p.waitForTimeout(1500);
await p.screenshot({ path: 'shots/bird-direccion-sec.png' });
console.log('✓ direccion 4/4');

await b.close();
console.log('LISTO');
