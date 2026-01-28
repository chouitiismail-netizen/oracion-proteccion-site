// JSON-LD Schema.org structured data generators
import { SEO_CONFIG, getCanonicalUrl } from "./seo";
import type { PageData } from "./content";

// WebSite schema for homepage
export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SEO_CONFIG.siteName,
    description: SEO_CONFIG.siteTagline,
    url: getCanonicalUrl(),
    inLanguage: SEO_CONFIG.language,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${getCanonicalUrl()}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

// Organization schema
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SEO_CONFIG.siteName,
    url: getCanonicalUrl(),
    logo: `${getCanonicalUrl()}/icon-512.png`,
    sameAs: [],
  };
}

// BreadcrumbList schema for article pages
export function generateBreadcrumbSchema(page: PageData) {
  const items = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: getCanonicalUrl(),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: page.category.charAt(0).toUpperCase() + page.category.slice(1),
      item: getCanonicalUrl(),
    },
    {
      "@type": "ListItem",
      position: 3,
      name: page.title,
      item: getCanonicalUrl(page.slug),
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items,
  };
}

// Article schema for prayer/content pages
export function generateArticleSchema(page: PageData) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.metaTitle || page.title,
    description: page.metaDescription,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    author: {
      "@type": "Organization",
      name: SEO_CONFIG.siteName,
      url: getCanonicalUrl(),
    },
    publisher: {
      "@type": "Organization",
      name: SEO_CONFIG.siteName,
      url: getCanonicalUrl(),
      logo: {
        "@type": "ImageObject",
        url: `${getCanonicalUrl()}/icon-512.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": getCanonicalUrl(page.slug),
    },
    inLanguage: SEO_CONFIG.language,
    keywords: page.keywords.join(", "),
  };
}

// WebPage schema for legal pages
export function generateWebPageSchema(page: PageData) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.metaTitle || page.title,
    description: page.metaDescription,
    url: getCanonicalUrl(page.slug),
    inLanguage: SEO_CONFIG.language,
    datePublished: page.publishedAt,
    dateModified: page.updatedAt,
    isPartOf: {
      "@type": "WebSite",
      name: SEO_CONFIG.siteName,
      url: getCanonicalUrl(),
    },
  };
}

// Combined schema for homepage
export function generateHomePageSchema() {
  return [
    generateWebsiteSchema(),
    generateOrganizationSchema(),
  ];
}

// Combined schema for article pages
export function generatePageSchema(page: PageData) {
  if (page.category === "legal") {
    return [generateWebPageSchema(page)];
  }
  return [
    generateArticleSchema(page),
    generateBreadcrumbSchema(page),
  ];
}
