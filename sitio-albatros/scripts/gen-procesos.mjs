// Genera PROCESOS.md a partir del resultado del workflow de revisión.
import { readFileSync, writeFileSync } from 'node:fs';

const SRC = process.argv[2];
const OUT = 'PROCESOS.md';
const data = JSON.parse(readFileSync(SRC, 'utf8'));
const reg = data.result.registro;

const EM = { funcional: '✅', parcial: '🟡', placeholder: '⬜' };
const counts = { funcional: 0, parcial: 0, placeholder: 0 };
let total = 0;
for (const a of reg) for (const p of a.procesos || []) { counts[p.estado] = (counts[p.estado] || 0) + 1; total++; }

const esc = (s) => (s || '').replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim();

let md = `# Registro de procesos — Campus & Sitio Grupo Cultural Albatros

> Generado por agentes de revisión (auditoría automática del proyecto a la fecha).
> Fecha: 2026-06-20 · **Desplegado en:** https://proyecto-muestra-adebd.web.app

## Resumen

- **Áreas revisadas:** ${reg.length}
- **Procesos registrados:** ${total}
- **Estado:** ${EM.funcional} Funcional ${counts.funcional} · ${EM.parcial} Parcial ${counts.parcial || 0} · ${EM.placeholder} Placeholder ${counts.placeholder || 0}

Leyenda — ✅ funcional (MVP operativo) · 🟡 parcial (funciona con límites) · ⬜ placeholder (UI sin lógica real).

---
`;

let n = 0;
for (const a of reg) {
  md += `\n## ${a.area}\n\n${a.resumen || ''}\n\n`;
  md += `| # | Proceso | Estado | Funcionalidad | Notas |\n|---|---------|:------:|---------------|-------|\n`;
  for (const p of a.procesos || []) {
    n++;
    md += `| ${n} | **${esc(p.nombre)}** | ${EM[p.estado] || ''} | ${esc(p.descripcion)} | ${esc(p.notas) || '—'} |\n`;
  }
  md += '\n';
}

md += `\n---\n\n### Pendientes reales detectados (no bloqueantes)\n\n`;
const notas = [];
for (const a of reg) for (const p of a.procesos || []) if (p.notas && p.notas.trim()) notas.push(`- **${a.area} · ${p.nombre}:** ${esc(p.notas)}`);
md += notas.join('\n') + '\n';

writeFileSync(OUT, md);
console.log(`PROCESOS.md -> ${reg.length} áreas, ${total} procesos (${counts.funcional}✅ / ${counts.parcial || 0}🟡 / ${counts.placeholder || 0}⬜)`);
