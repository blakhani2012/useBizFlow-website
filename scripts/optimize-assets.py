#!/usr/bin/env python3
"""Build the web-ready image assets for the marketing site.

  python3 scripts/optimize-assets.py            # everything
  python3 scripts/optimize-assets.py logos      # just the logos
  python3 scripts/optimize-assets.py screens    # just the screenshots

Sources live outside `public/` so only optimised files ship in the export:

  screenshots-src/capture-v3/*.png   3010x1720 captures (capture-app-screens.js)
  screenshots-src/logo-light.png     original logo exports (opaque background)
  screenshots-src/logo-dark.png

Outputs:

  public/screenshots/capture-v3/*.webp     1600px wide, q82 (~8x smaller than PNG)
  public/screenshots/capture-v3/crm-hero.webp   readable crop for the home hero
  public/logo-light.png / logo-dark.png     transparent, cropped, 180px tall
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "screenshots-src"
OUT = ROOT / "public" / "screenshots" / "capture-v3"

SCREEN_WIDTH = 1600
SCREEN_QUALITY = 82
LOGO_HEIGHT = 180

# Crop of crm.png used in the home hero, as fractions of the full capture:
# KPI row + today's follow-ups + the start of "This Week". Skips the sidebar,
# the greeting line and the rows further down.
HERO_CROP = (0.155, 0.175, 0.752, 0.683)  # left, top, right, bottom


def knock_out_background(im: Image.Image) -> Image.Image:
    """Flood-fill the background from the corners to transparent, then crop."""
    im = im.convert("RGBA")
    rgb = im.convert("RGB")
    # Fill the background with a sentinel colour we can turn into a mask.
    sentinel = (255, 0, 255)
    for corner in [(0, 0), (im.width - 1, 0), (0, im.height - 1), (im.width - 1, im.height - 1)]:
        ImageDraw.floodfill(rgb, corner, sentinel, thresh=28)
    # Sentinel pixels are exactly (255, 0, 255); nothing in the logo artwork is.
    alpha = Image.eval(rgb.split()[1], lambda v: 0 if v == 0 else 255)
    im.putalpha(alpha)
    bbox = im.getbbox()
    pad = int(im.height * 0.03)
    bbox = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(im.width, bbox[2] + pad), min(im.height, bbox[3] + pad))
    return im.crop(bbox)


def build_logos() -> None:
    for name in ("logo-light", "logo-dark"):
        src = SRC / f"{name}.png"
        im = knock_out_background(Image.open(src))
        scale = LOGO_HEIGHT / im.height
        im = im.resize((round(im.width * scale), LOGO_HEIGHT), Image.LANCZOS)
        dest = ROOT / "public" / f"{name}.png"
        im.save(dest, optimize=True)
        print(f"{dest.relative_to(ROOT)}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")


def build_screens() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total_in = total_out = 0
    for src in sorted((SRC / "capture-v3").glob("*.png")):
        im = Image.open(src).convert("RGB")
        scale = SCREEN_WIDTH / im.width
        small = im.resize((SCREEN_WIDTH, round(im.height * scale)), Image.LANCZOS)
        dest = OUT / f"{src.stem}.webp"
        small.save(dest, "WEBP", quality=SCREEN_QUALITY, method=6)
        total_in += src.stat().st_size
        total_out += dest.stat().st_size
        print(f"{dest.name:32s} {src.stat().st_size // 1024:5d} KB -> {dest.stat().st_size // 1024:4d} KB")

        if src.stem == "crm":
            l, t, r, b = HERO_CROP
            crop = im.crop((round(l * im.width), round(t * im.height), round(r * im.width), round(b * im.height)))
            hero = OUT / "crm-hero.webp"
            crop.save(hero, "WEBP", quality=88, method=6)
            print(f"{hero.name:32s} crop {crop.width}x{crop.height} -> {hero.stat().st_size // 1024} KB")
    print(f"total {total_in // 1024 // 1024} MB -> {total_out // 1024 // 1024} MB")


if __name__ == "__main__":
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what in ("all", "logos"):
        build_logos()
    if what in ("all", "screens"):
        build_screens()
