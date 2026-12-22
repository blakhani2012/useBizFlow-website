#!/usr/bin/env python3
"""Build the web-ready image assets for the marketing site.

  python3 scripts/optimize-assets.py            # everything
  python3 scripts/optimize-assets.py logos      # just the logos
  python3 scripts/optimize-assets.py screens    # just the screenshots

Sources live outside `public/` so only optimised files ship in the export:

  screenshots-src/capture-v3/*.png   3010x1720 captures (capture-app-screens.js)
  screenshots-src/logo.png           master Deetzo lockup: navy wordmark, navy and blue mark
  screenshots-src/logo-white.png     the same lockup in solid white, for dark grounds

Outputs:

  public/screenshots/capture-v3/*.webp     1600px wide, q82 (~8x smaller than PNG)
  public/screenshots/capture-v3/*-960.webp the same screens for phones
  public/screenshots/capture-v3/crm-hero.webp   readable crop for the home hero
  public/logo-light.png                    master, trimmed, 180px tall
  public/logo-dark.png                     white master, trimmed, 180px tall
  src/app/icon.png, apple-icon.png, favicon.ico   the "d" mark on its own, on white
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "screenshots-src"
OUT = ROOT / "public" / "screenshots" / "capture-v3"

SCREEN_WIDTH = 1600
PHONE_WIDTH = 960  # served through src/lib/screenshots.ts
SCREEN_QUALITY = 82
LOGO_HEIGHT = 180
ICON_SIZE = 512
APPLE_ICON_SIZE = 180
# A faint haze around exported artwork (alpha under 8 of 255), left in, widens
# the crop and pushes the mark off-centre in the favicon.
HAZE_ALPHA = 8
# The mark sits on a white rounded tile in the tab icon. Half the mark is navy,
# which all but vanishes on a dark tab strip; the white tile keeps it visible.
TILE_RADIUS = 0.22  # of the side
TILE_PADDING = 0.12  # of the side, on each edge
# iOS rounds the touch icon itself and wants the artwork inside a safe area.
APPLE_PADDING = 0.16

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
    im.putalpha(im.getchannel("A").point(lambda v: 0 if v < HAZE_ALPHA else v))
    return im.crop(im.getbbox())


def mark_of(lockup: Image.Image) -> Image.Image:
    """The "d" mark at the left of the lockup: up to the first empty column."""
    columns, _ = lockup.getchannel("A").getprojection()
    mark = lockup.crop((0, 0, columns.index(0), lockup.height))
    return mark.crop(mark.getbbox())


def on_ground(mark: Image.Image, side: int, padding: float, radius: float) -> Image.Image:
    """[mark] centred on a white square [side] px across, [padding] of the side
    clear on every edge. [radius] rounds the corners; 0 leaves it full-bleed.
    Drawn at four times the size and scaled down, so the corners are smooth."""
    big = side * 4
    ground = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    ImageDraw.Draw(ground).rounded_rectangle(
        (0, 0, big - 1, big - 1), radius=round(big * radius), fill=(255, 255, 255, 255)
    )
    room = round(big * (1 - 2 * padding))
    scale = room / max(mark.size)
    art = mark.resize((round(mark.width * scale), round(mark.height * scale)), Image.LANCZOS)
    ground.alpha_composite(art, ((big - art.width) // 2, (big - art.height) // 2))
    return ground.resize((side, side), Image.LANCZOS)


def resize_to_height(im: Image.Image, height: int) -> Image.Image:
    return im.resize((round(im.width * height / im.height), height), Image.LANCZOS)


def save(im: Image.Image, dest: Path, palette: bool = False) -> None:
    """[palette]: 256 colours, no dithering. The logo is three flat colours and
    their blends, so this looks the same at about a seventh of the size."""
    dest.parent.mkdir(parents=True, exist_ok=True)
    if palette:
        im = im.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)
    im.save(dest, optimize=True)
    print(f"{dest.relative_to(ROOT)}  {im.width}x{im.height}  {dest.stat().st_size // 1024} KB")


def build_logos() -> None:
    lockup = trim(Image.open(SRC / "logo.png"))
    public = ROOT / "public"
    save(resize_to_height(lockup, LOGO_HEIGHT), public / "logo-light.png", palette=True)
    save(
        resize_to_height(trim(Image.open(SRC / "logo-white.png")), LOGO_HEIGHT),
        public / "logo-dark.png",
        palette=True,
    )

    # The mark stands alone as the tab icon and the touch icon. Next picks
    # these up from app/ by name.
    app = ROOT / "src" / "app"
    mark = mark_of(lockup)
    tab = on_ground(mark, ICON_SIZE, TILE_PADDING, TILE_RADIUS)
    save(tab, app / "icon.png", palette=True)

    apple = on_ground(mark, APPLE_ICON_SIZE, APPLE_PADDING, 0)
    save(apple.convert("RGB"), app / "apple-icon.png")

    # Small sizes only: browsers that want a big icon take icon.png.
    ico = app / "favicon.ico"
    tab.save(ico, sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print(f"{ico.relative_to(ROOT)}  multi-size  {ico.stat().st_size // 1024} KB")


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
    what = sys.argv[1] if len(sys.argv) > 1 else "all"
    if what in ("all", "logos"):
        build_logos()
    if what in ("all", "screens"):
        build_screens()
