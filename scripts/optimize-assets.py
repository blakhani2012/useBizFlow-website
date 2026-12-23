#!/usr/bin/env python3
"""Build the web-ready screenshots for the marketing site.

  python3 scripts/optimize-assets.py

Sources live outside `public/` so only optimised files ship in the export:

  screenshots-src/capture-v3/*.png   3010x1720 captures (capture-app-screens.js)

Outputs:

  public/screenshots/capture-v3/*.webp     1600px wide, q82 (~8x smaller than PNG)
  public/screenshots/capture-v3/*-960.webp the same screens for phones
  public/screenshots/capture-v3/crm-hero.webp   readable crop for the home hero

The logo and icons are built from SVG by scripts/build-logos.js.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "screenshots-src"
OUT = ROOT / "public" / "screenshots" / "capture-v3"

SCREEN_WIDTH = 1600
PHONE_WIDTH = 960  # served through src/lib/screenshots.ts
SCREEN_QUALITY = 82

# Regions pixelated on their way into public/, as (left, top, width, height)
# percentages of the capture. The app screens are shot from a live tenant, so
# anything that identifies a real person or exposes real money is masked here.
# Keep this in step with scripts/capture-app-screens.js, which decides which
# screens are too sensitive to capture at all.
REDACTIONS = {
    # Lead list — the MOBILE column.
    "crm-leads": [(44.0, 46.5, 8.4, 53.5)],
    # Detail panel on the right carries the account owner's own mobile number.
    "crm-followups": [(90.5, 29.0, 8.5, 3.0)],
    # Customer table — the PHONE and GSTIN columns.
    "sales-customers": [(36.5, 29, 8, 71), (72, 29, 9, 71)],
    # Balance sheet — headline totals, then the Assets and Liabilities amounts.
    # Structure, account names and the tab bar stay legible; the money does not.
    "books": [(16, 26.0, 62, 4.0), (47, 47, 10, 53), (87, 47, 11, 53)],
    # First row — a real company's name inside the product name.
    "work-orders": [(40.6, 41.7, 4.0, 2.0)],
    # First row — a real company's name inside the project name.
    "projects": [(32.85, 42.5, 2.55, 2.2)],
}

# Sep 2026 redesign: list rows now print the party's phone number as a muted
# second line under its name — customer on the sales screens, supplier on the
# purchase ones. A fixed rectangle cannot mask that without swallowing the
# names too (the two alternate down the column), so MUTED_LINE_COLUMNS names
# the column band instead and mask_muted_lines finds the sub-lines by colour:
# the name is near-black (luminance ~31) and the phone is grey (~145), so a
# text line containing no dark pixel at all is the phone. That keeps working
# when the row count or pitch changes on the next re-capture.
# Values are (left, top, right, bottom) percentages bounding the column.
# Only the sales screens need this: their rows carry real customers' mobile
# numbers. The purchase-side screens show one synthetic "Test Contact ·
# 9200000001" against a UAT supplier, which is not worth pixelating over.
MUTED_LINE_COLUMNS = {
    "sales-invoices": (34.0, 41.0, 49.0, 100.0),
    "sales-orders": (26.0, 41.0, 41.0, 100.0),
    "sales-quotes": (27.5, 41.0, 41.5, 100.0),
    "sales-deliveries": (33.0, 41.0, 41.0, 100.0),
    "sales-payments": (49.0, 41.0, 57.0, 100.0),
}

# Crop of crm.png used in the home hero, as fractions of the full capture:
# KPI row + today's follow-ups + the start of "This Week". Skips the sidebar,
# the greeting line and the rows further down.
HERO_CROP = (0.155, 0.175, 0.752, 0.683)  # left, top, right, bottom


def redact(im: Image.Image, regions: list[tuple[float, float, float, float]]) -> Image.Image:
    """Pixelate rectangles given as (left, top, width, height) percentages.

    Applied here rather than to the capture on disk, so the source PNG stays
    intact and — more importantly — a re-capture cannot silently republish the
    unredacted version. Whatever ships is redacted every time it is built.
    """
    im = im.copy()
    for l, t, w, h in regions:
        pixelate(
            im,
            (
                round(l / 100 * im.width),
                round(t / 100 * im.height),
                round((l + w) / 100 * im.width),
                round((t + h) / 100 * im.height),
            ),
        )
    return im


def pixelate(im: Image.Image, box: tuple[int, int, int, int]) -> None:
    """Pixelate one box of `im` in place, at roughly 26px cells."""
    patch = im.crop(box)
    if not patch.width or not patch.height:
        return
    cells_w = max(1, patch.width // 26)
    cells_h = max(1, patch.height // 26)
    patch = patch.resize((cells_w, cells_h), Image.BOX).resize(patch.size, Image.NEAREST)
    im.paste(patch, box)


def mask_muted_lines(
    im: Image.Image,
    bounds: tuple[float, float, float, float],
    dark: int = 100,
    ink: int = 200,
    pad: int = 4,
) -> tuple[Image.Image, int]:
    """Pixelate the muted grey sub-lines inside a table column.

    Within the column the party name is near-black and the phone number under
    it is grey, so they separate by luminance alone: a run of pixel rows that
    carries ink but never gets darker than `dark` is the phone line. Returns
    the image and how many lines were masked, so a band that has drifted off
    its column shows up as a count of zero rather than as a silent leak.
    """
    im = im.copy()
    l, t, r, b = bounds
    x0, y0 = round(l / 100 * im.width), round(t / 100 * im.height)
    x1, y1 = round(r / 100 * im.width), round(b / 100 * im.height)
    band = im.crop((x0, y0, x1, y1)).convert("L")

    # Classify each pixel row on its own rather than splitting the column into
    # lines on blank rows first: on the tighter tables the name and the phone
    # under it touch, with no clear row between them to split on.
    mins = [min(band.crop((0, y, band.width, y + 1)).getdata()) for y in range(band.height)]
    muted = [dark <= m < ink for m in mins]

    masked = 0
    start = None
    for y in range(band.height + 1):
        is_muted = y < band.height and muted[y]
        if is_muted and start is None:
            start = y
        elif not is_muted and start is not None:
            if y - start >= 6:  # a text line, not a stray anti-aliased edge
                pixelate(im, (x0, y0 + start - pad, x1, y0 + y + pad))
                masked += 1
            start = None
    return im, masked


def build_screens() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    total_in = total_out = 0
    for src in sorted((SRC / "capture-v3").glob("*.png")):
        im = Image.open(src).convert("RGB")
        if src.stem in REDACTIONS:
            im = redact(im, REDACTIONS[src.stem])
            print(f"{'  redacted ' + src.stem:32s} {len(REDACTIONS[src.stem])} region(s)")
        if src.stem in MUTED_LINE_COLUMNS:
            im, n = mask_muted_lines(im, MUTED_LINE_COLUMNS[src.stem])
            note = "phone line(s)" if n else "phone line(s)  <-- CHECK THE BAND"
            print(f"{'  masked ' + src.stem:32s} {n} {note}")
        scale = SCREEN_WIDTH / im.width
        small = im.resize((SCREEN_WIDTH, round(im.height * scale)), Image.LANCZOS)
        dest = OUT / f"{src.stem}.webp"
        small.save(dest, "WEBP", quality=SCREEN_QUALITY, method=6)
        total_in += src.stat().st_size
        total_out += dest.stat().st_size
        print(f"{dest.name:32s} {src.stat().st_size // 1024:5d} KB -> {dest.stat().st_size // 1024:4d} KB")
        # From `im`, not the PNG on disk, so the copy carries the same redactions.
        phone = im.resize((PHONE_WIDTH, round(im.height * PHONE_WIDTH / im.width)), Image.LANCZOS)
        phone.save(OUT / f"{src.stem}-{PHONE_WIDTH}.webp", "WEBP", quality=SCREEN_QUALITY, method=6)

        if src.stem == "crm":
            l, t, r, b = HERO_CROP
            crop = im.crop((round(l * im.width), round(t * im.height), round(r * im.width), round(b * im.height)))
            hero = OUT / "crm-hero.webp"
            crop.save(hero, "WEBP", quality=88, method=6)
            print(f"{hero.name:32s} crop {crop.width}x{crop.height} -> {hero.stat().st_size // 1024} KB")
    print(f"total {total_in // 1024 // 1024} MB -> {total_out // 1024 // 1024} MB")


if __name__ == "__main__":
    build_screens()
