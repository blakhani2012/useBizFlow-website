/**
 * `<img>` sources for a product screenshot in `public/screenshots/capture-v3/`.
 *
 * Phones get the 960px copy, about a third of the download. From 1024px up the
 * stated size is deliberately the full 1600px, so laptops keep the sharp file:
 * the app's small text goes soft if the 960px copy is stretched there.
 *
 * Both files come from `scripts/optimize-assets.py screens`. `src` stays last:
 * a browser that sees it before `srcSet` can start fetching the wrong file.
 */
export function screenshotSources(src: string) {
  return {
    srcSet: `${src.replace(/\.webp$/, "-960.webp")} 960w, ${src} 1600w`,
    sizes: "(min-width: 1024px) 1600px, calc(100vw - 3rem)",
    src,
  };
}
