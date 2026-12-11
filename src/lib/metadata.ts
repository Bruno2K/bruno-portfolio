import type { Metadata } from "next";
import { site } from "../content/site.ts";
import type { Locale } from "../i18n/config.ts";
import { ptBr } from "../i18n/dictionaries/pt-br.ts";
import { localizePath } from "../i18n/routing.ts";

const publicSiteUrl = "https://portfolio.brunoalgumacoisa.com";

function resolveSiteUrl(value: string) {
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "NEXT_PUBLIC_SITE_URL must be an HTTPS origin without a path, query, or hash.",
    );
  }

  return url;
}

export const siteUrl = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL || publicSiteUrl);

export function getCanonicalUrl(path: string) {
  return new URL(path, siteUrl).toString();
}

export function getLocalizedCanonicalUrl(locale: Locale, path: string) {
  return getCanonicalUrl(path === "/" ? `/${locale}` : localizePath(locale, path));
}

type PageMetadata = {
  title: string;
  description: string;
  path: string;
};

export function getSocialImageAlt(locale: string) {
  return locale === "pt-br" ? ptBr.site.ogImageAlt : site.ogImageAlt;
}

type LocalizedPageMetadata = PageMetadata & {
  locale: Locale;
  siteName: string;
  defaultTitle: string;
  translated?: boolean;
};

export function createLocalizedPageMetadata({
  title,
  description,
  path,
  locale,
  siteName,
  defaultTitle,
  translated = true,
}: LocalizedPageMetadata): Metadata {
  const canonicalUrl = getLocalizedCanonicalUrl(locale, path);
  const socialTitle = title === defaultTitle ? title : `${title} · ${siteName}`;
  const image = { width: 1200, height: 630, alt: getSocialImageAlt(locale) };

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: translated
        ? {
            en: getLocalizedCanonicalUrl("en", path),
            "pt-BR": getLocalizedCanonicalUrl("pt-br", path),
            "x-default": getCanonicalUrl(path),
          }
        : undefined,
    },
    openGraph: {
      title: socialTitle,
      description,
      type: "website",
      siteName,
      locale: locale === "pt-br" ? "pt_BR" : "en_US",
      alternateLocale: translated ? (locale === "pt-br" ? "en_US" : "pt_BR") : undefined,
      images: [{ ...image, url: getLocalizedCanonicalUrl(locale, "/opengraph-image/default"), type: "image/png" }],
      url: canonicalUrl,
    },
    twitter: {
      card: "summary_large_image",
      images: [{ ...image, url: getLocalizedCanonicalUrl(locale, "/twitter-image/default") }],
      title: socialTitle,
      description,
    },
  };
}
