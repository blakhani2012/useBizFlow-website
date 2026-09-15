#!/usr/bin/env python3
"""Build the web-ready image assets for the marketing site.

  python3 scripts/optimize-assets.py            # everything
  python3 scripts/optimize-assets.py logos      # just the logos
  python3 scripts/optimize-assets.py screens    # just the screenshots

Sources live outside `public/` so only optimised files ship in the export:

  screenshots-src/capture-v3/*.png   3010x1720 captures (capture-app-screens.js)
  screenshots-src/logo.png           master Deetzo lockup, dark wordmark

Outputs:

  public/screenshots/capture-v3/*.webp     1600px wide, q82 (~8x smaller than PNG)
  public/screenshots/capture-v3/crm-hero.webp   readable crop for the home hero
  public/logo-light.png                    master, trimmed, 180px tall
  public/logo-dark.png                     wordmark knocked to white for dark grounds
  src/app/icon.png, apple-icon.png, favicon.ico   the monogram tile on its own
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
ICON_SIZE = 512
APPLE_ICON_SIZE = 180
BRAND_PURPLE = (72, 20, 169, 255)  # sampled from the logo tile

# Regions pixelated on their way into public/, as (left, top, width, height)
# percentages of the capture. The app screens are shot from a live tenant, so
# anything that identifies a real person or exposes real money is masked here.
# Keep this in step with scripts/capture-app-screens.js, which decides which
# screens are too sensitive to capture at all.
REDACTIONS = {
    # Lead list — the MOBILE column.
    "crm-leads": [(46.5, 50, 9, 50)],
    # Detail panel on the right carries the account owner's own mobile number.
    "crm-followups": [(90, 31, 9, 5)],
    # Customer table — the PHONE and GSTIN columns.
    "sales-customers": [(36, 31, 9, 69), (70, 31, 10, 69)],
    # Balance sheet — headline totals, then the Assets and Liabilities amounts.
    # Structure, account names and the tab bar stay legible; the money does not.
    "books": [(16, 29, 57, 7), (47, 50, 10, 50), (87, 50, 11, 38)],
}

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


def trim(im: Image.Image) -> Image.Image:
    """Crop to the artwork, knocking out an opaque background first if there is one."""
    im = im.convert("RGBA")
    if im.getextrema()[3][0] == 255:  # fully opaque export — flood-fill the background
        im = knock_out_background(im)
    return im.crop(im.getbbox())


def whiten_wordmark(im: Image.Image) -> Image.Image:
    """Recolour the near-black wordmark to white, leaving the purple tile alone.

    Only neutral dark pixels are touched, so the tile (saturated purple) and the
    white monogram inside it survive. Alpha is untouched, which keeps the glyph
    edges anti-aliased against whatever the logo sits on.
    """
    im = im.convert("RGBA")
    px = im.load()
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a and max(r, g, b) - min(r, g, b) < 25 and (r + g + b) / 3 < 120:
                px[x, y] = (255, 255, 255, a)
    return im


def resize_to_height(im: Image.Image, height: int) -> Image.Image:
    return im.resize((round(im.width * height / im.height), height), Image.LANCZOS)


def save(im: Image.Image, dest: Path) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, optimize=True)
    print(f"{dest.relative_to(ROOT)}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")


def build_logos() -> None:
    master = trim(Image.open(SRC / "logo.png"))

    save(resize_to_height(master, LOGO_HEIGHT), ROOT / "public" / "logo-light.png")
    save(resize_to_height(whiten_wordmark(master), LOGO_HEIGHT), ROOT / "public" / "logo-dark.png")

    # The monogram tile is the square at the left of the lockup; it stands alone
    # as the favicon and the touch icon. Next picks these up from app/ by name.
    app = ROOT / "src" / "app"
    tile = master.crop((0, 0, master.height, master.height))
    save(tile.resize((ICON_SIZE, ICON_SIZE), Image.LANCZOS), app / "icon.png")

    # iOS applies its own rounded mask, so the touch icon is full-bleed: the
    # tile's own rounded corners are filled in with the brand purple.
    apple = Image.new("RGBA", (APPLE_ICON_SIZE, APPLE_ICON_SIZE), BRAND_PURPLE)
    apple.alpha_composite(tile.resize((APPLE_ICON_SIZE, APPLE_ICON_SIZE), Image.LANCZOS))
    save(apple.convert("RGB"), app / "apple-icon.png")

    ico = app / "favicon.ico"
    tile.save(ico, sizes=[(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)])
    print(f"{ico.relative_to(ROOT)}  multi-size  {ico.stat().st_size // 1024} KB")


def redact(im: Image.Image, regions: list[tuple[float, float, float, float]]) -> Image.Image:
    """Pixelate rectangles given as (left, top, width, height) percentages.

    Applied here rather than to the capture on disk, so the source PNG stays
    intact and — more importantly — a re-capture cannot silently republish the
    unredacted version. Whatever ships is redacted every time it is built.
    """
    im = im.copy()
    for l, t, w, h in regions:
        box = (
            round(l / 100 * im.width),
            round(t / 100 * im.height),
            round((l + w) / 100 * im.width),
            round((t + h) / 100 * im.height),
        )
        patch = im.crop(box)
        cells_w = max(1, patch.width // 26)
        cells_h = max(1, patch.height // 26)
        patch = patch.resize((cells_w, cells_h), Image.BOX).resize(
            patch.size, Image.NEAREST
        )
        im.paste(patch, box)
    return im


def build_screens() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total_in = total_out = 0
    for src in sorted((SRC / "capture-v3").glob("*.png")):
        im = Image.open(src).convert("RGB")
        if src.stem in REDACTIONS:
            im = redact(im, REDACTIONS[src.stem])
            print(f"{'  redacted ' + src.stem:32s} {len(REDACTIONS[src.stem])} region(s)")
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
