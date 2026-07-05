import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => {
  for (const c of ['msedge', 'chrome']) { try { return await chromium.launch({ channel: c, headless: true }); } catch {} }
  return await chromium.launch({ headless: true });
})();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.goto(BASE + '/', { waitUntil: 'load' });
await p.addStyleTag({ content: '.reveal{opacity:1!important;transform:none!important}' });
await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
await p.evaluate(() => document.fonts && document.fonts.ready);
try { await p.waitForLoadState('networkidle', { timeout: 8000 }); } catch {}
await p.waitForTimeout(900);
const h1 = await p.evaluate(() => {
  const h = document.querySelector('.hero h1');
  if (!h) return 'NO H1';
  const r = h.getBoundingClientRect(); const s = getComputedStyle(h);
  return { text: h.textContent.trim().slice(0, 40), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), color: s.color, opacity: s.opacity, fs: s.fontSize };
});
console.log('H1', JSON.stringify(h1));
await p.screenshot({ path: 'shots/12-mobile-home.png' });
console.log('✓ 12-mobile-home');
await p.click('#burger', { force: true });
await p.waitForTimeout(700);
await p.screenshot({ path: 'shots/13-mobile-menu.png' });
console.log('✓ 13-mobile-menu');
await b.close();
