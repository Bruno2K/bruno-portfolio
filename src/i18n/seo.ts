import type { MetadataRoute } from "next";
import { locales } from "./config.ts";
import { getCanonicalUrl, getLocalizedCanonicalUrl } from "../lib/metadata.ts";

export function createLocalizedSitemap(paths: readonly string[]): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: getLocalizedCanonicalUrl(locale, path),
      alternates: {
        languages: {
          en: getLocalizedCanonicalUrl("en", path),
          "pt-BR": getLocalizedCanonicalUrl("pt-br", path),
          "x-default": getCanonicalUrl(path),
        },
      },
    })),
  );
}
