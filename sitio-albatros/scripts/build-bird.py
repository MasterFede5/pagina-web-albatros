# Recorta el fondo del albatros (detecta fondo claro u oscuro automáticamente,
# inundando desde los bordes para proteger el interior del ave) y compone un
# sprite horizontal de N frames fijos para animar el aleteo con CSS steps(N).
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

BASE = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\panel materias\simulación de vuelo")
OUT = Path(r"C:\Users\biote\OneDrive\Área de Trabalho\página web\sitio-albatros\public\img\bird")
OUT.mkdir(parents=True, exist_ok=True)
SENT = (255, 0, 255)
N = 24            # frames del sprite (fijo -> CSS estable)
FW, FH = 300, 170  # lienzo por frame (fijo)

def find_frames():
    # busca imágenes sueltas o dentro de subcarpetas (zip extraído)
    fs = [p for p in BASE.rglob("*") if p.suffix.lower() in (".png", ".webp", ".jpg", ".jpeg")]
    def key(p):
        m = re.findall(r"(\d+)", p.stem)
        return int(m[-1]) if m else 0
    return sorted(fs, key=key)

def cutout(im):
    im = im.convert("RGB")
    W, H = im.size
    arr = np.asarray(im).astype(int)
    corners = [arr[0, 0], arr[0, W - 1], arr[H - 1, 0], arr[H - 1, W - 1]]
    bgc = np.mean(corners, axis=0)
    dark = bgc.mean() < 90
    if dark:
        # fondo "void" oscuro: umbral GLOBAL -> quita el void conectado Y el encerrado
        # entre las alas; cierre morfológico tapa huecos pequeños en plumas oscuras.
        diff = np.abs(arr - bgc).sum(axis=2)
        am = Image.fromarray(np.where(diff < 26, 0, 255).astype("uint8"), "L")
        am = am.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(9))
        am = am.filter(ImageFilter.GaussianBlur(0.9))
    else:
        # fondo claro: inundación desde los bordes (protege el cuerpo blanco interior)
        work = im.copy(); px = work.load()
        seeds = []
        for x in (0, W // 2, W - 1):
            seeds += [(x, 0), (x, H - 1)]
        for y in (0, H // 2, H - 1):
            seeds += [(0, y), (W - 1, y)]
        for s in seeds:
            if sum(abs(int(px[s][k]) - bgc[k]) for k in range(3)) < 44:
                ImageDraw.floodfill(work, s, SENT, thresh=44)
        a = np.asarray(work)
        bg = (a[:, :, 0] == 255) & (a[:, :, 1] == 0) & (a[:, :, 2] == 255)
        am = Image.fromarray(np.where(bg, 0, 255).astype("uint8"), "L")
        am = am.filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.7))
    out = im.convert("RGBA"); out.putalpha(am)
    bb = out.getbbox()
    return out.crop(bb) if bb else out

frames = find_frames()
assert frames, "no encontré frames en " + str(BASE)
# submuestreo uniforme a N
idxs = [round(i * (len(frames) - 1) / (N - 1)) for i in range(N)] if len(frames) >= N else list(range(len(frames)))
sel = [frames[i] for i in idxs]
cuts = [cutout(Image.open(f)) for f in sel]
strip = Image.new("RGBA", (FW * len(cuts), FH), (0, 0, 0, 0))
for i, c in enumerate(cuts):
    s = min(FW / c.width, FH / c.height)
    cc = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
    strip.paste(cc, (i * FW + (FW - cc.width) // 2, (FH - cc.height) // 2), cc)
strip.save(OUT / "fly-sprite.webp", "WEBP", quality=90, method=6)
cuts[len(cuts) // 2].save(OUT / "glide.webp", "WEBP", quality=90, method=6)

# hoja de contacto sobre gris -> para detectar a simple vista residuos de fondo negro
cols = 6; rows = (len(cuts) + cols - 1) // cols; cw, chh = 168, 100
sheet = Image.new("RGB", (cols * cw, rows * chh), (118, 120, 124))
for i, c in enumerate(cuts):
    s = min(cw / c.width, chh / c.height)
    cc = c.resize((max(1, round(c.width * s)), max(1, round(c.height * s))), Image.LANCZOS)
    cell = Image.new("RGBA", (cw, chh), (118, 120, 124, 255)); cell.alpha_composite(cc, ((cw - cc.width) // 2, (chh - cc.height) // 2))
    sheet.paste(cell.convert("RGB"), ((i % cols) * cw, (i // cols) * chh))
sheet.save(OUT / "_contact.webp", "WEBP", quality=85)
print(f"OK -> {len(frames)} fuente -> sprite {len(cuts)} frames {FW}x{FH}; hoja de contacto {cols}x{rows}")
