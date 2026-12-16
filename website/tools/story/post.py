# bloom + webp export: python3 post.py IN_DIR OUT_DIR [first last]
import sys, os, numpy as np
from PIL import Image, ImageFilter
src, dst = sys.argv[1], sys.argv[2]
a, b = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1, 200)
os.makedirs(f'{dst}/d', exist_ok=True); os.makedirs(f'{dst}/m', exist_ok=True)
for i in range(a, b + 1):
    fp = f'{src}/f_{i:03d}.png'
    if not os.path.exists(fp): continue
    im = Image.open(fp).convert('RGB')
    arr = np.asarray(im).astype(np.float32) / 255
    lum = arr @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    arr = arr ** 1.12
    lum = arr @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    mask = np.clip((lum - 0.86) / 0.14, 0, 1)[..., None]
    bright = Image.fromarray((arr * mask * 255).astype(np.uint8))
    glow = np.zeros_like(arr)
    for r, k in ((6, 0.35), (22, 0.35), (60, 0.3)):
        glow += np.asarray(bright.filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255 * k
    glow *= np.array([1.0, 0.82, 0.55], np.float32)  # warm gold bloom
    out = 1 - (1 - arr) * (1 - np.clip(glow * 0.5, 0, 1))   # screen blend
    o = Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))
    o.save(f'{dst}/d/f-{i:03d}.webp', quality=64, method=5)
    o.resize((800, 450), Image.LANCZOS).save(f'{dst}/m/f-{i:03d}.webp', quality=62, method=5)
    print(i, end=' ', flush=True)
