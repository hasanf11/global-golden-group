# Soft gold bloom + WebP export for the scroll film.
#   python post.py IN_DIR OUT_DIR [first last]
#   -> OUT_DIR/d/f-###.webp (1920px, q70) and OUT_DIR/m/f-###.webp (960px)
import sys, os, numpy as np
from PIL import Image, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
a, b = (int(sys.argv[3]), int(sys.argv[4])) if len(sys.argv) > 4 else (1, 300)
Q_D, Q_M = 70, 66
os.makedirs(f'{dst}/d', exist_ok=True); os.makedirs(f'{dst}/m', exist_ok=True)
rng = np.random.default_rng(1)
LUMA = np.array([0.2126, 0.7152, 0.0722], np.float32)

for i in range(a, b + 1):
    fp = f'{src}/f_{i:03d}.png'
    if not os.path.exists(fp): continue
    im = Image.open(fp)
    arr = np.asarray(im).astype(np.float32)
    arr = arr[..., :3] / (65535.0 if arr.max() > 255 else 255.0)
    lum = arr @ LUMA
    mask = np.clip((lum - 0.8) / 0.2, 0, 1)[..., None]
    bright = arr * mask
    glow = np.zeros_like(arr)
    small = Image.fromarray((bright * 255).astype(np.uint8)).resize((arr.shape[1] // 2, arr.shape[0] // 2), Image.BILINEAR)
    for r, k in ((4, 0.4), (14, 0.35), (40, 0.3)):
        g = small.filter(ImageFilter.GaussianBlur(r)).resize((arr.shape[1], arr.shape[0]), Image.BILINEAR)
        glow += np.asarray(g).astype(np.float32) / 255 * k
    glow *= np.array([1.0, 0.8, 0.52], np.float32)                     # warm gold bloom
    out = 1 - (1 - arr) * (1 - np.clip(glow * 0.55, 0, 1))             # screen blend
    out += rng.normal(0, 0.6 / 255, out.shape).astype(np.float32)      # fine dither: no banding in the dark floor
    o = Image.fromarray((np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8))
    o.save(f'{dst}/d/f-{i:03d}.webp', quality=Q_D, method=6)
    o.resize((960, 540), Image.LANCZOS).save(f'{dst}/m/f-{i:03d}.webp', quality=Q_M, method=6)
    print(i, end=' ', flush=True)
print()
