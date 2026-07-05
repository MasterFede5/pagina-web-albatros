// Genera src/data/gallery.json a partir de las imágenes reales en public/img.
// Reproducible: vuelve a correr cada vez que agregues/quites fotos.
//   node scripts/gen-gallery.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const imgDir = join(root, 'public', 'img');
const files = readdirSync(imgDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

const cats = [
  { id: 'tecno', es: 'Plantel Tecno', en: 'Tecno Campus', match: /^(plantel_tecno|tecno_arq)/ },
  { id: 'albatros', es: 'Plantel Albatros', en: 'Albatros Campus', match: /^plantel_albatros/ },
  { id: 'natacion', es: 'Torneo de Natación', en: 'Swim Meet', match: /^natacion/ },
  { id: 'sanpatricio', es: "Saint Patrick's Day", en: "Saint Patrick's Day", match: /^sanpatricio/ },
  { id: 'familia', es: 'La Familia', en: 'The Family', match: /^familia/ },
  { id: 'conocimiento', es: 'Espacio del Conocimiento', en: 'Knowledge Space', match: /^(conocimiento|album8|album2)/ },
  { id: 'comunidad', es: 'Nuestra Comunidad', en: 'Our Community', match: /^(alumno|orgullo)/ },
];
const exclude = /^(Direct|Diract|Directora|Directoria|cga_isotipo|logo)/i;

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true });
const items = [];
for (const f of files.sort(natural)) {
  if (exclude.test(f)) continue;
  const cat = cats.find((c) => c.match.test(f));
  if (!cat) continue;
  items.push({ src: `/img/${f}`, cat: cat.id });
}
const categories = cats
  .map(({ id, es, en }) => ({ id, es, en, count: items.filter((i) => i.cat === id).length }))
  .filter((c) => c.count > 0);

writeFileSync(join(root, 'src', 'data', 'gallery.json'), JSON.stringify({ categories, items }, null, 2) + '\n');
console.log(`gallery.json -> ${items.length} imágenes en ${categories.length} categorías`);
for (const c of categories) console.log(`  ${c.id.padEnd(13)} ${c.count}`);
