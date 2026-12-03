import type { Metadata } from "next";

export const SITE_URL = "https://studio.fabianh.me";

interface LocalizedMetadataOptions {
  lang: string;
  /** Route suffix starting with "/" (e.g. "/about", "/pricing") or "" for home */
  routePath?: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  openGraphTitleEs?: string;
  openGraphTitleEn?: string;
}

/**
 * Centralized Next.js Metadata builder enforcing canonical URLs and ES/EN hreflang alternates.
 */
export function buildLocalizedMetadata({
  lang,
  routePath = "",
  titleEs,
  titleEn,
  descriptionEs,
  descriptionEn,
  openGraphTitleEs,
  openGraphTitleEn,
}: LocalizedMetadataOptions): Metadata {
  const isEs = lang === "es";
  const normalizedSuffix = routePath ? (routePath.startsWith("/") ? routePath : `/${routePath}`) : "";
  const title = isEs ? titleEs : titleEn;
  const description = isEs ? descriptionEs : descriptionEn;

  return {
    title,
    description,
    alternates: {
      canonical: `${SITE_URL}/${lang}${normalizedSuffix}`,
      languages: {
        es: `${SITE_URL}/es${normalizedSuffix}`,
        en: `${SITE_URL}/en${normalizedSuffix}`,
      },
    },
    ...(openGraphTitleEs || openGraphTitleEn
      ? {
          openGraph: {
            title: isEs ? openGraphTitleEs || titleEs : openGraphTitleEn || titleEn,
            description,
            url: `${SITE_URL}/${lang}${normalizedSuffix}`,
          },
        }
      : {}),
  };
}
