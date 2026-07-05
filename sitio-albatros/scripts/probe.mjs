import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4321';
const b = await (async () => { for (const c of ['msedge','chrome']){try{return await chromium.launch({channel:c,headless:true})}catch{}} return await chromium.launch({headless:true}); })();
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true });
const p = await ctx.newPage();
await p.goto(BASE + '/', { waitUntil: 'load' });
await p.waitForTimeout(400);
const overflow = await p.evaluate(() => ({ innerW: window.innerWidth, scrollW: document.documentElement.scrollWidth, bodyScrollW: document.body.scrollWidth }));
await p.click('#burger', { force: true });
await p.waitForTimeout(700);
const menu = await p.evaluate(() => {
  const m = document.getElementById('mobileMenu');
  const cs = getComputedStyle(m);
  const links = Array.from(m.querySelectorAll('a, button')).slice(0, 12).map((a) => {
    const r = a.getBoundingClientRect();
    const s = getComputedStyle(a);
    return { t: (a.textContent || '').trim().slice(0, 18), x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height), opacity: s.opacity, color: s.color };
  });
  return { menuZ: cs.zIndex, transform: cs.transform, visibility: cs.visibility, display: cs.display, rect: m.getBoundingClientRect(), count: m.querySelectorAll('a,button').length, links };
});
console.log('OVERFLOW', JSON.stringify(overflow));
console.log('MENU', JSON.stringify(menu, null, 1));
await b.close();
