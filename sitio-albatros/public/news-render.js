// ============================================================================
//  RENDERIZADOR COMPARTIDO DE PUBLICACIONES (bento)
//  Lo usan el panel /admin/noticias (vista previa) y la página pública /noticias.
//  Construye nodos DOM con textContent (sin innerHTML de datos) => sin XSS.
// ============================================================================

// --- Opciones limitadas y elegantes (consistentes con la marca) ---
export const THEMES = {
  navy:  { label: 'Marino',     css: 'linear-gradient(180deg,#0a1430,#070d20)' },
  glass: { label: 'Cristal',    css: 'linear-gradient(180deg,rgba(24,46,92,.55),rgba(11,22,52,.45))' },
  blue:  { label: 'Azul',       css: 'linear-gradient(150deg,#12275c,#2f6fe0)' },
  red:   { label: 'Rojo',       css: 'linear-gradient(150deg,#3a0a10,#e11d2a)' },
  gold:  { label: 'Oro',        css: 'linear-gradient(150deg,#3a2e10,#e8b54a)' },
  plain: { label: 'Transparente', css: 'transparent' },
};

export const ACCENTS = {
  blue:  '#3f7ce0',
  red:   '#e11d2a',
  gold:  '#e8b54a',
  sky:   '#86b6ff',
  white: '#ffffff',
};

export const SIZES = {
  s:  'clamp(13px,1.5vw,15px)',
  m:  'clamp(15px,2vw,19px)',
  l:  'clamp(20px,3vw,30px)',
  xl: 'clamp(28px,5vw,52px)',
};

export const CATEGORIES = {
  noticia: 'Noticia',
  logro:   'Logro',
  evento:  'Evento',
};

// ---------------------------------------------------------------- helpers
export function fmtDate(ts) {
  let d = null;
  if (!ts) return '';
  if (typeof ts.toDate === 'function') d = ts.toDate();
  else if (ts.seconds) d = new Date(ts.seconds * 1000);
  else d = new Date(ts);
  if (isNaN(d)) return '';
  return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
}

function el(tag, cls) { const n = document.createElement(tag); if (cls) n.className = cls; return n; }

// ---------------------------------------------------------------- un tile
function buildTile(tile) {
  const cell = el('div', 'news-tile news-tile--' + (tile.type || 'text'));
  const cs = Math.max(1, tile.cs || 1), rs = Math.max(1, tile.rs || 1);
  cell.style.gridColumn = (tile.c || 'auto') + ' / span ' + cs;
  cell.style.gridRow = (tile.r || 'auto') + ' / span ' + rs;

  if (tile.type === 'image' && tile.url) {
    const img = el('img');
    img.src = tile.url; img.alt = tile.caption || '';
    img.loading = 'lazy';
    img.style.objectFit = tile.fit || 'cover';
    cell.appendChild(img);
    if (tile.caption) { const cap = el('span', 'news-tile__cap'); cap.textContent = tile.caption; cell.appendChild(cap); }
  } else if (tile.type === 'video' && tile.url) {
    const v = el('video');
    v.src = tile.url; v.controls = true; v.playsInline = true; v.preload = 'metadata';
    v.style.objectFit = tile.fit || 'cover';
    if (tile.caption) v.setAttribute('aria-label', tile.caption);
    cell.appendChild(v);
  } else { // texto
    const box = el('div', 'news-tile__text');
    box.style.textAlign = tile.align || 'left';
    box.style.fontSize = SIZES[tile.size] || SIZES.m;
    box.style.color = tile.color || 'var(--ink)';
    box.style.fontWeight = tile.weight === 'bold' ? '800' : '500';
    if (tile.size === 'xl' || tile.size === 'l') box.style.fontFamily = 'var(--font-display)';
    box.style.lineHeight = (tile.size === 'xl' || tile.size === 'l') ? '1.1' : '1.55';
    // respeta saltos de línea sin permitir HTML
    (tile.text || '').split('\n').forEach((line, i) => {
      if (i) box.appendChild(el('br'));
      box.appendChild(document.createTextNode(line));
    });
    cell.appendChild(box);
  }
  return cell;
}

// ---------------------------------------------------------------- post completo
export function buildPost(post) {
  const stage = el('article', 'news-stage');
  stage.style.background = (THEMES[post.theme?.bg] || THEMES.navy).css;
  stage.style.setProperty('--accent', post.theme?.accent || ACCENTS.blue);

  const grid = el('div', 'news-grid');
  const cols = Math.max(1, Math.min(4, post.layout?.cols || 2));
  const rows = Math.max(1, Math.min(6, post.layout?.rows || 2));
  grid.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
  grid.style.gridTemplateRows = 'repeat(' + rows + ',minmax(110px,auto))';

  (post.tiles || []).forEach((t) => grid.appendChild(buildTile(t)));
  stage.appendChild(grid);
  return stage;
}

// ---------------------------------------------------------------- tarjeta lista
export function buildCard(post, id) {
  const a = el('button', 'news-card');
  a.type = 'button';
  a.dataset.id = id;

  const media = el('div', 'news-card__media');
  if (post.cover) { const img = el('img'); img.src = post.cover; img.alt = post.title || ''; img.loading = 'lazy'; media.appendChild(img); }
  else media.classList.add('news-card__media--empty');
  a.appendChild(media);

  const body = el('div', 'news-card__body');
  const meta = el('div', 'news-card__meta');
  const cat = el('span', 'news-card__cat');
  cat.textContent = CATEGORIES[post.category] || 'Noticia';
  const date = el('span', 'news-card__date');
  date.textContent = fmtDate(post.publishedAt || post.createdAt);
  meta.append(cat, date);

  const h = el('h3', 'news-card__title');
  h.textContent = post.title || 'Sin título';
  const p = el('p', 'news-card__excerpt');
  p.textContent = post.excerpt || '';

  body.append(meta, h, p);
  a.appendChild(body);
  return a;
}
