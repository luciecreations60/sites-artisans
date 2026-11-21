type Props = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: "lazy" | "eager";
  decoding?: "async" | "auto" | "sync";
  onError?: () => void;
};

/**
 * Affiche un <picture> WebP + fallback si une variante .webp existe à côté
 * (générée via scripts/optimize-images.mjs). Sinon, img classique.
 */
export function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  loading = "lazy",
  decoding = "async",
  onError,
}: Props) {
  const webpSrc = src.replace(/\.(jpe?g|png)$/i, ".webp");
  const hasRaster = /\.(jpe?g|png)$/i.test(src);

  if (!hasRaster || webpSrc === src) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        decoding={decoding}
        onError={onError}
      />
    );
  }

  return (
    <picture>
      <source srcSet={webpSrc} type="image/webp" />
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        loading={loading}
        decoding={decoding}
        onError={onError}
      />
    </picture>
  );
}
