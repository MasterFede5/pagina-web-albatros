import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const BASE = 'http://localhost:4321';
const OUT = 'shots';
mkdirSync(OUT, { recursive: true });

const REVEAL = `.reveal{opacity:1!important;transform:none!important}* {scroll-behavior:auto!important}`;

async function launch() {
  for (const channel of ['msedge', 'chrome']) {
    try { return await chromium.launch({ channel, headless: true }); }
    catch (e) { console.log(`(${channel} no disponible: ${e.message.split('\n')[0]})`); }
  }
  return await chromium.launch({ headless: true });
}

async function settle(page) {
  await page.addStyleTag({ content: REVEAL });
  // forzar carga de imágenes perezosas
  await page.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
  await page.waitForTimeout(400);
  try { await page.waitForLoadState('networkidle', { timeout: 6000 }); } catch {}
}

async function scrollTo(page, sel) {
  await page.evaluate((s) => { const el = document.querySelector(s); if (el) el.scrollIntoView({ block: 'start' }); }, sel);
  await page.waitForTimeout(700);
}

const browser = await launch();

// ---------- Escritorio 1440x900 ----------
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

const shots = [
  { file: '01-home-hero', url: '/', },
  { file: '02-home-tourpromo', url: '/', sel: '.tourpromo' },
  { file: '03-home-planteles', url: '/', sel: '.campus' },
  { file: '05-oferta', url: '/oferta', sel: '.split' },
  { file: '06-niveles', url: '/niveles', sel: '#primaria' },
  { file: '07-planteles-mapa', url: '/planteles', sel: '#tecno' },
  { file: '08-galeria', url: '/galeria', sel: '.gallery__grid' },
  { file: '09-admisiones', url: '/admisiones', sel: '.steps' },
  { file: '10-contacto', url: '/contacto', sel: 'form' },
  { file: '11-nosotros', url: '/nosotros', sel: '#mision' },
];

let last = '';
for (const s of shots) {
  if (s.url !== last) { await page.goto(BASE + s.url, { waitUntil: 'load' }); last = s.url; }
  await settle(page);
  if (s.sel) await scrollTo(page, s.sel);
  await page.screenshot({ path: `${OUT}/${s.file}.png` });
  console.log('✓', s.file);
}

// ---------- Tour virtual abierto ----------
await page.goto(BASE + '/', { waitUntil: 'load' });
await settle(page);
await page.click('[data-tour-open]');
await page.waitForTimeout(1500);
await page.screenshot({ path: `${OUT}/04-tour.png` });
console.log('✓ 04-tour');

await ctx.close();

// ---------- Móvil 390x844 ----------
const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
const mp = await m.newPage();
await mp.goto(BASE + '/', { waitUntil: 'load' });
await settle(mp);
await mp.screenshot({ path: `${OUT}/12-mobile-home.png` });
console.log('✓ 12-mobile-home');
// menú móvil
await mp.click('#burger');
await mp.waitForTimeout(600);
await mp.screenshot({ path: `${OUT}/13-mobile-menu.png` });
console.log('✓ 13-mobile-menu');
await m.close();

await browser.close();
console.log('LISTO');
