# Optimiza las 5 materias adicionales (imágenes sueltas) a webp.
from PIL import Image
from pathlib import Path

SRC = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\panel materias")
OUT = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\sitio-albatros\public\img\panel")
OUT.mkdir(parents=True, exist_ok=True)

mapping = {
    "ChatGPT Image 20 jun 2026, 06_56_34 p.m. (1).png": "subj-natacion.webp",
    "ChatGPT Image 20 jun 2026, 06_56_34 p.m. (2).png": "subj-ingles.webp",
    "ChatGPT Image 20 jun 2026, 06_56_35 p.m. (3).png": "subj-deportes.webp",
    "ChatGPT Image 20 jun 2026, 06_56_35 p.m. (4).png": "subj-tareas.webp",
    "ChatGPT Image 20 jun 2026, 06_56_35 p.m. (5).png": "subj-danza.webp",
}
MAXW = 1600
for src, out in mapping.items():
    f = SRC / src
    if not f.exists():
        print("  falta", src); continue
    s = Image.open(f).convert("RGB")
    if s.width > MAXW:
        s = s.resize((MAXW, round(s.height * MAXW / s.width)), Image.LANCZOS)
    s.save(OUT / out, "WEBP", quality=82, method=6)
    print(out, s.size)
print("LISTO")
