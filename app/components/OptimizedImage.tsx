import {
  buildWebpSrcSet,
  defaultSizesForRole,
  toWebpSrc,
} from "~/lib/responsiveImage";

type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "auto" | "sync";
  /** Priorité LCP — utiliser `high` uniquement sur l’image hero visible. */
  fetchPriority?: "high" | "low" | "auto";
  /** sizes CSS ; sinon dérivé de `role`. */
  sizes?: string;
  /** Rôle d’affichage pour sizes + srcSet adaptés. */
  role?: "hero" | "card" | "thumb" | "content" | "full";
  /** Désactive le srcSet responsive (ex. logos). */
  responsive?: boolean;
  onError?: () => void;
};

/**
 * <picture> WebP + fallback raster, avec srcSet responsive
 * (variantes `-w480/-w800/-w1200.webp` via scripts/optimize-images.mjs).
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  loading = "lazy",
  decoding = "async",
  fetchPriority,
  sizes,
  role = "content",
  responsive = true,
  onError,
}: Props) {
  const hasRaster = /\.(jpe?g|png)$/i.test(src);
  const webpSrc = hasRaster ? toWebpSrc(src) : src;
  const resolvedSizes = sizes ?? defaultSizesForRole(role);
  const webpSrcSet = responsive && hasRaster ? buildWebpSrcSet(src) : undefined;

  if (!hasRaster) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        sizes={responsive ? resolvedSizes : undefined}
        onError={onError}
      />
    );
  }

  return (
    <picture>
      <source srcSet={webpSrcSet ?? webpSrc} type="image/webp" sizes={resolvedSizes} />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        sizes={resolvedSizes}
        onError={onError}
      />
    </picture>
  );
}
