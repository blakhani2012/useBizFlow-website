/**
 * Builds the logo and icon files from the two SVG masters in public/:
 *
 *   public/deetzo_wordmark_navy.svg        the logo, for white and light grounds
 *   public/deetzo_mark_white_on_navy.svg   the "d" tile on its own (the app icon)
 *
 * The header and footer use the wordmark SVG as it is. This writes:
 *
 *   src/app/icon.svg        the tile, as the browser-tab icon
 *   src/app/favicon.ico     the tile at 16, 32 and 48 px, for browsers without SVG icons
 *   src/app/apple-icon.png  the tile with square corners, 180 px: iOS rounds it itself
 *   public/logo-light.png   the wordmark, 180 px tall, for the structured data
 *
 * Next picks the three src/app files up by name. Run from the repo root:
 *
 *   node scripts/build-logos.js
 *
 * then `node scripts/generate-og-images.js`, as the share images carry the logo too.
 */
const fs = require("fs");
const path = require("path");
const sharp = require(require.resolve("sharp", { paths: [process.cwd()] }));

const ROOT = process.cwd();
const WORDMARK = path.join(ROOT, "public", "deetzo_wordmark_navy.svg");
const MARK = path.join(ROOT, "public", "deetzo_mark_white_on_navy.svg");
const APP = path.join(ROOT, "src", "app");
const NAVY = "#0F2A43"; // --deetzo-navy, the tile's own colour
const LOGO_HEIGHT = 180;
const ICO_SIZES = [16, 32, 48];
const APPLE_ICON_SIZE = 180;

/** [svg] rasterised large, then scaled down to [size] px tall. */
function render(svg, height) {
  return sharp(svg, { density: 300 }).resize({ height });
}

/** An .ico holding PNG images, which every current browser reads. */
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  const entries = Buffer.alloc(16 * images.length);
  let offset = header.length + entries.length;
  images.forEach(({ size, png }, i) => {
    const at = i * 16;
    entries.writeUInt8(size, at); // width
    entries.writeUInt8(size, at + 1); // height
    entries.writeUInt16LE(1, at + 4); // colour planes
    entries.writeUInt16LE(32, at + 6); // bits per pixel
    entries.writeUInt32LE(png.length, at + 8);
    entries.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([header, entries, ...images.map((image) => image.png)]);
}

function report(file) {
  const { size } = fs.statSync(file);
  console.log(`${path.relative(ROOT, file).padEnd(24)} ${(size / 1024).toFixed(1)} KB`);
}

(async () => {
  const mark = fs.readFileSync(MARK);

  const icon = path.join(APP, "icon.svg");
  fs.writeFileSync(icon, mark);
  report(icon);

  const favicon = path.join(APP, "favicon.ico");
  const images = await Promise.all(
    ICO_SIZES.map(async (size) => ({ size, png: await render(mark, size).png().toBuffer() })),
  );
  fs.writeFileSync(favicon, ico(images));
  report(favicon);

  // The tile's rounded corners are transparent. Filled with its navy, the
  // icon is a full square, which iOS then rounds to its own shape.
  const apple = path.join(APP, "apple-icon.png");
  await render(mark, APPLE_ICON_SIZE).flatten({ background: NAVY }).png().toFile(apple);
  report(apple);

  const logo = path.join(ROOT, "public", "logo-light.png");
  await render(fs.readFileSync(WORDMARK), LOGO_HEIGHT)
    .png({ palette: true, compressionLevel: 9 })
    .toFile(logo);
  const { width, height } = await sharp(logo).metadata();
  report(logo);
  console.log(`  ${width}x${height}: keep the logo's width and height in src/components/JsonLd.tsx in step`);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
