// SEO Configuration - Centralized constants for "Oraciones de protección"

export const SEO_CONFIG = {
  siteName: "Oraciones de protección",
  siteTagline: "Oraciones originales para pedir protección para el hogar, la familia, los viajes y el descanso, confiando en Dios cada día.",
  locale: "es_ES",
  language: "es",
  themeColor: "#7c3aed", // Purple accent matching the design
  twitterHandle: undefined, // Add if you have a Twitter account

  getBaseUrl: () => process.env.NEXT_PUBLIC_SITE_URL || "https://oracion-proteccion-site.vercel.app",

  // Default keywords for the site
  defaultKeywords: [
    "oraciones de protección",
    "oraciones católicas",
    "protección divina",
    "oraciones para la familia",
    "protección espiritual",
    "oración de protección",
  ],
} as const;

// Helper to generate canonical URL
export function getCanonicalUrl(path: string = ""): string {
  const baseUrl = SEO_CONFIG.getBaseUrl();
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return path ? `${baseUrl}${cleanPath}` : baseUrl;
}
