import type { Metadata } from "next";

const SITE_URL = "https://artesemaroma.konnexy.com.br";
const BRAND = "Artes em Aroma";
const SITE_NAME = "Loja Artes em Aroma";
const DEFAULT_IMAGE = "/images/logo-artes-em-aroma.jpg";

type CatalogParams = Record<string, string | string[] | undefined>;

/** A clean catalog is indexable; filters and pagination use the catalog canonical. */
export function hasCatalogFilters(params: CatalogParams): boolean {
  return ["q", "categoria", "uso", "sort", "minPrice", "maxPrice", "page"].some((key) => {
    const value = params[key];
    return Array.isArray(value)
      ? value.some((item) => item.trim() !== "")
      : typeof value === "string" && value.trim() !== "";
  });
}

/** Keep the share title/description/URL aligned with the canonical page. */
export function buildPublicPageMetadata(input: {
  title: string;
  description: string;
  path: string;
  index?: boolean;
  image?: { url: string; alt: string };
}): Metadata {
  const title = input.title.trim().replace(/\s*\|\s*(?:Loja\s+)?Artes em Aroma$/i, "");
  const brandedTitle = `${title} | ${BRAND}`;
  const url = new URL(input.path, SITE_URL).href;
  const image = input.image?.url
    ? input.image
    : { url: DEFAULT_IMAGE, alt: SITE_NAME };

  return {
    title: { absolute: brandedTitle },
    description: input.description,
    alternates: { canonical: url },
    robots: { index: input.index !== false, follow: true },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url,
      title: brandedTitle,
      description: input.description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description: input.description,
      images: [image.url],
    },
  };
}
