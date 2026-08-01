"""Create a transparent, cropped icon from the club logo photo.

Removes the white background by flood-filling from the image borders (so the
white frame *inside* the cube survives), then crops to the cube artwork.
"""

from PIL import Image, ImageDraw, ImageFilter
import sys

SRC = "src/IMG_9336.png"
OUT = "src/logo-icon.png"
MARKER = (255, 0, 255)
TOLERANCE = 40
SIZE = 512

img = Image.open(SRC).convert("RGB")
w, h = img.size

# Pad by 1px so a fully bleeding background still has a seed point on all sides.
canvas = Image.new("RGB", (w + 2, h + 2), (255, 255, 255))
canvas.paste(img, (1, 1))

for seed in [(0, 0), (canvas.width - 1, 0), (0, canvas.height - 1), (canvas.width - 1, canvas.height - 1)]:
    ImageDraw.floodfill(canvas, seed, MARKER, thresh=TOLERANCE)

flooded = canvas.crop((1, 1, w + 1, h + 1))
px = flooded.load()
src = img.load()

alpha = Image.new("L", (w, h), 255)
ap = alpha.load()
for y in range(h):
    for x in range(w):
        if px[x, y] == MARKER:
            ap[x, y] = 0

# Soften the cut edge so it does not look jagged when scaled down.
alpha = alpha.filter(ImageFilter.GaussianBlur(0.8))

out = img.convert("RGBA")
out.putalpha(alpha)

# Crop to the cube: bound by saturated (non-grey) pixels, which are the stickers.
minx, miny, maxx, maxy = w, h, 0, 0
for y in range(h):
    for x in range(w):
        r, g, b = src[x, y]
        if max(r, g, b) - min(r, g, b) > 40:
            minx, miny = min(minx, x), min(miny, y)
            maxx, maxy = max(maxx, x), max(maxy, y)

if maxx <= minx:
    sys.exit("no coloured pixels found")

# Pad outward to keep the white cube frame around the stickers.
pad = int(0.05 * max(maxx - minx, maxy - miny))
minx, miny = max(0, minx - pad), max(0, miny - pad)
maxx, maxy = min(w, maxx + pad), min(h, maxy + pad)

# The "DVHS Cubing Club" wordmark sits below the cube and would be unreadable at
# icon size, so cut the crop off at the first row of dark text pixels.
text_top = next(
    (
        y
        for y in range(h // 2, h)
        if sum(1 for x in range(w) if sum(src[x, y]) / 3 < 90) > 5
    ),
    h,
)
maxy = min(maxy, text_top)

cube = out.crop((minx, miny, maxx, maxy))

# Centre on a square transparent canvas so the icon scales predictably.
side = max(cube.width, cube.height)
square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
square.paste(cube, ((side - cube.width) // 2, (side - cube.height) // 2), cube)
square = square.resize((SIZE, SIZE), Image.LANCZOS)
square.save(OUT)

print(f"source {w}x{h} -> crop {cube.width}x{cube.height} -> {OUT} {SIZE}x{SIZE}")
