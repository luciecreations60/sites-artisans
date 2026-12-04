/** Largeurs de variantes générées par `scripts/optimize-images.mjs`. */
export const RESPONSIVE_WIDTHS = [480, 800, 1200] as const;

export type ResponsiveWidth = (typeof RESPONSIVE_WIDTHS)[number];

/** Remplace l’extension raster par `.webp`. */
export function toWebpSrc(src: string): string {
  return src.replace(/\.(jpe?g|png)$/i, ".webp");
}

/** Variante `photo-w800.webp` à partir de `photo.jpg` / `photo.webp`. */
export function toWidthVariant(src: string, width: ResponsiveWidth): string {
  return src.replace(/\.(jpe?g|png|webp)$/i, `-w${width}.webp`);
}

/**
 * Construit un srcSet WebP responsive.
 * Les navigateurs modernes choisissent la largeur ; le fallback img reste le JPG/PNG.
 */
export function buildWebpSrcSet(src: string): string | undefined {
  if (!/\.(jpe?g|png|webp)$/i.test(src)) return undefined;
  const fullWebp = /\.webp$/i.test(src) ? src : toWebpSrc(src);
  const entries = RESPONSIVE_WIDTHS.map((w) => `${toWidthVariant(src, w)} ${w}w`);
  entries.push(`${fullWebp} 1600w`);
  return entries.join(", ");
}

/** sizes CSS par défaut selon le rôle d’affichage. */
export function defaultSizesForRole(
  role: "hero" | "card" | "thumb" | "content" | "full",
): string {
  switch (role) {
    case "hero":
      return "(max-width: 720px) 100vw, min(560px, 42vw)";
    case "card":
      return "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 360px";
    case "thumb":
      return "(max-width: 640px) 45vw, 200px";
    case "full":
      return "100vw";
    case "content":
    default:
      return "(max-width: 720px) 100vw, min(800px, 70vw)";
  }
}
