# Usuwa napis "gotuj z dzieckiem i dla dziecka" ze zdjecia gotuj-z-dzieckiem-2
# (napis lezy na gladkim szarym tle studia, nie na osobach). 3.12.2026.
import cv2, numpy as np
im = cv2.imread('/work/src.webp', cv2.IMREAD_COLOR)
assert im is not None and im.shape[:2] == (1000, 1000), im.shape if im is not None else None
h, w = im.shape[:2]
hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(np.int32)
S, V = hsv[..., 1], hsv[..., 2]
roi = np.zeros((h, w), bool); roi[0:352, 170:600] = True
g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY)
bg = cv2.medianBlur(g, 81).astype(np.int32)
tekst = roi & ((np.abs(g.astype(np.int32) - bg) > 9) | (S > 45))
tekst = cv2.dilate(tekst.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15))) > 0
tekst &= cv2.dilate(roi.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0
zrodlo = (~tekst) & (S < 40) & (V > 45)
f = im.astype(np.float32); wgt = zrodlo.astype(np.float32)
fill = None
for sigma in (12, 25, 50):
    num = cv2.GaussianBlur(f * wgt[..., None], (0, 0), sigma)
    den = cv2.GaussianBlur(wgt, (0, 0), sigma)
    cand = num / np.maximum(den[..., None], 1e-6); ok = den > 0.25
    if fill is None: fill, got = cand, ok
    else: fill = np.where(got[..., None], fill, cand); got = got | ok
fillb = cv2.GaussianBlur(fill, (0, 0), 6)
res = f - cv2.GaussianBlur(f, (0, 0), 2)
sd = float(res[zrodlo & cv2.dilate(roi.astype(np.uint8), np.ones((61, 61), np.uint8)).astype(bool)].std())
noise = np.random.default_rng(7).normal(0, sd, (h, w, 1)).astype(np.float32)
m = cv2.GaussianBlur(tekst.astype(np.float32), (0, 0), 2.5)[..., None]
out = np.clip(f * (1 - m) + (fillb + noise * 0.9) * m, 0, 255).astype(np.uint8)
cv2.imwrite('/work/out.webp', out, [cv2.IMWRITE_WEBP_QUALITY, 86])
print('OK maska', int(tekst.sum()), 'zielone_po', int((cv2.cvtColor(out, cv2.COLOR_BGR2HSV)[0:352, 170:600, 1] > 60).sum()))
