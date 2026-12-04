/**
 * Chargement polices découpé :
 * - critique (marketing) : Fraunces + Manrope
 * - démos / studio : presets additionnels
 */
export const CRITICAL_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500;1,9..144,600&family=Manrope:wght@400;500;600;700;800&display=swap";

export const DEMO_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800&family=Bitter:wght@500;600;700&family=Hanken+Grotesk:wght@400;500;600;700&family=Spectral:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Work+Sans:wght@400;500;600;700&display=swap";

export const fontPreconnectLinks = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
] as const;

export const criticalFontLinks = [
  ...fontPreconnectLinks,
  { rel: "stylesheet", href: CRITICAL_FONTS_HREF },
] as const;

export const demoFontLinks = [{ rel: "stylesheet", href: DEMO_FONTS_HREF }] as const;
