"""Colour each land dot from NASA Blue Marble imagery (public domain).

Usage: python3 scripts/land-colors.py path/to/earth-blue-marble.jpg
(The image ships with the npm package three-globe, example/img/.)
Reads the [lon,lat,...] pairs written by scripts/land-dots.mjs and rewrites
src/data/land-dots.json as {"pal": [hex...], "d": [lon,lat,colourIndex,...]}.
"""
import json, sys, colorsys
from PIL import Image

src = "src/data/land-dots.json"
data = json.load(open(src))
pairs = data if isinstance(data, list) else [v for i, v in enumerate(data["d"]) if i % 3 != 2]
im = Image.open(sys.argv[1]).convert("RGB")
W, H = im.size
px = im.load()

def sample(lon, lat, rad=0.45):
    x0, x1 = int((lon + 180 - rad) / 360 * W), int((lon + 180 + rad) / 360 * W)
    y0, y1 = int((90 - lat - rad) / 180 * H), int((90 - lat + rad) / 180 * H)
    s = [0, 0, 0]; n = 0
    for y in range(max(y0, 0), min(y1 + 1, H)):
        for x in range(x0, x1 + 1):
            p = px[x % W, y]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; n += 1
    return [c / n for c in s]

def tune(rgb):
    # a touch more saturation and light so the dots read on a pale page
    h, l, s = colorsys.rgb_to_hls(*[c / 255 for c in rgb])
    s = min(1, s * 1.3); l = min(0.92, l * 1.1 + 0.07)
    return [round(c * 255) for c in colorsys.hls_to_rgb(h, l, s)]

cols = [tune(sample(pairs[i], pairs[i + 1])) for i in range(0, len(pairs), 2)]
strip = Image.new("RGB", (len(cols), 1)); strip.putdata([tuple(c) for c in cols])
q = strip.quantize(colors=24, method=Image.Quantize.MEDIANCUT)
pal = q.getpalette()[: 24 * 3]
idx = list(q.getdata())
out = []
for i, k in enumerate(idx): out += [pairs[2 * i], pairs[2 * i + 1], k]
json.dump({"pal": ["#%02x%02x%02x" % tuple(pal[3 * k:3 * k + 3]) for k in range(24)], "d": out},
          open(src, "w"), separators=(",", ":"))
print(len(idx), "dots,", "palette:", " ".join("#%02x%02x%02x" % tuple(pal[3*k:3*k+3]) for k in range(24)))
