"""Replace the plain white background of the headshot with a dark backdrop lit from behind.

Runs locally (Pillow + NumPy only); the photo is never uploaded anywhere.
Usage: python scripts/relight-photo.py public/profile/maria-bio-headshot-original.jpg public/profile/maria-bio-headshot-square.jpg

How it works:
1. Background mask: near-white, low-colour pixels connected to the top, left or right edge (flood fill).
   The bottom edge is skipped because the white blouse touches it.
2. The mask edge is feathered so hair blends softly.
3. New background: deep navy with a warm radial glow behind the head (the "light at the back").
4. A thin rim light is added where the subject meets the glow, as a real backlight would do.
"""
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageFilter

src, dst = sys.argv[1], sys.argv[2]
img = Image.open(src).convert("RGB")
a = np.asarray(img).astype(np.float32)
h, w, _ = a.shape

# 1. Candidate background pixels: bright and nearly grey (white wall).
bright = a.min(axis=2)
chroma = a.max(axis=2) - a.min(axis=2)
cand = (bright > 200) & (chroma < 28)

bg = np.zeros((h, w), bool)
q = deque()
for x in range(w):
    if cand[0, x]:
        q.append((0, x))
for y in range(h):
    for x in (0, w - 1):
        if cand[y, x]:
            q.append((y, x))
while q:
    y, x = q.popleft()
    if bg[y, x] or not cand[y, x]:
        continue
    bg[y, x] = True
    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        ny, nx = y + dy, x + dx
        if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and cand[ny, nx]:
            q.append((ny, nx))

# 2. Subject alpha with a feathered edge (also closes tiny holes in the hair).
alpha = Image.fromarray(((~bg) * 255).astype(np.uint8))
# Close tiny holes, then shrink the edge by ~2 px so no white fringe from the old wall remains.
alpha = alpha.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.8))
al = np.asarray(alpha).astype(np.float32)[..., None] / 255.0

# 3. Backlit backdrop: navy base, warm glow centred behind the head, slight vignette.
yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
cx, cy = w * 0.50, h * 0.36
d = np.sqrt(((xx - cx) / (w * 0.78)) ** 2 + ((yy - cy) / (h * 0.70)) ** 2)
glow = np.clip(1 - d, 0, 1) ** 1.35
navy = np.array([11, 28, 48], np.float32)
warm = np.array([255, 206, 140], np.float32)  # soft golden backlight
teal = np.array([16, 120, 98], np.float32)  # brand emerald towards the edges
edge = np.clip(d - 0.55, 0, 1)[..., None]
back = navy + (teal - navy) * edge * 0.35
back = back + (warm - back) * np.clip(glow[..., None] * 1.15, 0, 1)
vignette = np.clip(1.15 - 0.35 * np.sqrt(((xx - w / 2) / w) ** 2 + ((yy - h / 2) / h) ** 2) * 2, 0.75, 1)[..., None]
back = back * vignette

# 4. Rim light: a thin band just inside the subject's outline, tinted by the glow behind it.
outline = np.asarray(alpha.filter(ImageFilter.GaussianBlur(5))).astype(np.float32)[..., None] / 255.0
rim = np.clip((al - outline) * 3.2, 0, 1) * (0.35 + 0.65 * glow[..., None])
subject = a + (warm - a) * rim * 0.55

out = subject * al + back * (1 - al)
Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).save(dst, quality=92)
print(f"saved {dst} ({w}x{h}); background pixels replaced: {bg.mean():.0%}")
