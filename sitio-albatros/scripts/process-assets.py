# Procesa los assets del "Panel Materias":
#  - logo.jpeg (ave blanca sobre fondo negro) -> logo-hub.png transparente (clave por luminancia)
#  - subj-0..9.png (escenas cinematográficas ~2.5MB) -> subj-N.webp optimizadas (~1600px)
from PIL import Image
from pathlib import Path

SRC = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\panel materias\_extract\assets")
OUT = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\sitio-albatros\public\img\panel")
OUT.mkdir(parents=True, exist_ok=True)

# ---- Logo: quitar fondo oscuro -> silueta blanca con alfa por luminancia ----
im = Image.open(SRC / "logo.jpeg").convert("RGB")
gray = im.convert("L")
# negro -> alfa 0, blanco -> 255, con piso para limpiar ruido del JPEG
alpha = gray.point(lambda v: 0 if v < 16 else min(255, int((v - 16) * 1.22)))
white = Image.new("RGBA", im.size, (255, 255, 255, 0))
white.putalpha(alpha)
# recortar a la silueta y dejar margen cuadrado
bbox = alpha.getbbox()
if bbox:
    logo = white.crop(bbox)
    side = int(max(logo.size) * 1.16)
    canvas = Image.new("RGBA", (side, side), (255, 255, 255, 0))
    canvas.paste(logo, ((side - logo.width) // 2, (side - logo.height) // 2), logo)
    logo = canvas
else:
    logo = white
logo.save(OUT / "logo-hub.png")
print("logo-hub.png", logo.size)

# ---- Materias: optimizar a webp ----
MAXW = 1600
for i in range(10):
    src = SRC / f"subj-{i}.png"
    if not src.exists():
        print("  falta", src.name); continue
    s = Image.open(src).convert("RGB")
    if s.width > MAXW:
        s = s.resize((MAXW, round(s.height * MAXW / s.width)), Image.LANCZOS)
    s.save(OUT / f"subj-{i}.webp", "WEBP", quality=82, method=6)
    print(f"  subj-{i}.webp {s.size}")

print("LISTO ->", OUT)
