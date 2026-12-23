# Packs the frames from scripts/bake.mjs: fills the see-through area with the nearest edge colour
# (so compression can't leave a dark outline), then writes the PNGs ffmpeg turns into loop.webm.
import cv2, glob, os, sys
import numpy as np
src, dst, n = sys.argv[1], sys.argv[2], int(sys.argv[3]); os.makedirs(dst, exist_ok=True)
for p in sorted(glob.glob(src + '/loop-*.png')):
    im = cv2.imread(p, cv2.IMREAD_UNCHANGED).astype(np.float32); a = im[..., 3:] / 255
    pm = cv2.resize(np.dstack([im[..., :3] * a, a[..., 0]]), (n, n), interpolation=cv2.INTER_AREA)
    acc, al = pm[..., :3].copy(), pm[..., 3].copy(); lvl_c, lvl_a = acc, al
    for k in (5, 11, 23, 47):
        bc, ba = cv2.blur(lvl_c, (k, k)), cv2.blur(lvl_a, (k, k)); w = (1 - al)[..., None]
        acc, al = acc + bc * w, al + ba * (1 - al)
    rgb = np.where(al[..., None] > 1e-4, acc / np.maximum(al, 1e-4)[..., None], 60)
    cv2.imwrite(f'{dst}/{os.path.basename(p)}', np.dstack([rgb, pm[..., 3] * 255]).clip(0, 255).round().astype(np.uint8))
