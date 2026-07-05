# Optimiza las imágenes del LMS (PNG ~2.5MB -> webp) y ajusta las referencias.
import re, io, zipfile
from pathlib import Path
from PIL import Image

ROOT = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web")
DST = ROOT / "sitio-albatros" / "public" / "campus"
IMG = DST / "assets" / "img"
IMG.mkdir(parents=True, exist_ok=True)

z = zipfile.ZipFile(ROOT / "lms" / "lms (2).zip")
for n in z.namelist():
    if n.lower().endswith(".png") and "assets/img/" in n.replace("\\", "/"):
        name = Path(n).stem
        im = Image.open(io.BytesIO(z.read(n))).convert("RGB")
        if im.width > 1280:
            im = im.resize((1280, round(im.height * 1280 / im.width)), Image.LANCZOS)
        im.save(IMG / f"{name}.webp", "WEBP", quality=82, method=6)
        print("img", name, im.size)

# referencias .png -> .webp en data.js y app.jsx
for f in ("data.js", "app.jsx"):
    p = DST / f
    t = p.read_text(encoding="utf-8")
    t = re.sub(r"(assets/img/[A-Za-z0-9_-]+)\.png", r"\1.webp", t)
    p.write_text(t, encoding="utf-8")
    print("patched", f)

# enlace discreto de regreso al sitio dentro del LMS
ix = DST / "index.html"
h = ix.read_text(encoding="utf-8")
if "lms-back" not in h:
    link = ('<a href="/" class="lms-back" title="Volver al sitio">← Sitio</a>\n'
            '<style>.lms-back{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:60;'
            'font-family:system-ui,sans-serif;font-size:11px;letter-spacing:.12em;text-transform:uppercase;'
            'color:rgba(243,238,227,.55);background:rgba(10,12,10,.45);border:1px solid rgba(243,238,227,.16);'
            'padding:7px 14px;border-radius:999px;backdrop-filter:blur(8px);text-decoration:none}'
            '.lms-back:hover{color:#fff;border-color:rgba(243,238,227,.4)}</style>\n')
    h = h.replace("</body>", link + "</body>")
    ix.write_text(h, encoding="utf-8")
    print("back-link añadido")
print("LMS LISTO ->", DST)
