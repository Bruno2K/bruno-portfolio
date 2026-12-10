import type { MetadataRoute } from "next";
import { professionalCases } from "../content/professional-cases.ts";
import { en } from "../i18n/dictionaries/en.ts";
import { experienceCasePath, experiencePath, servicesPath } from "../i18n/routing.ts";
import { getLocalizedCanonicalUrl } from "../lib/metadata.ts";
import { createLocalizedSitemap } from "../i18n/seo.ts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["/", experiencePath, "/projects", "/side-projects", "/contact"];
  const casePaths = professionalCases.map(({ slug }) => experienceCasePath(slug));
  const projectPaths = en.projects.map((project) => `/projects/${project.slug}`);
  const evidencePaths = en.sideProjects.map(
    (project) => `/side-projects/${project.slug}`,
  );

  const entries = createLocalizedSitemap([
    ...staticPaths,
    ...casePaths,
    ...projectPaths,
    ...evidencePaths,
  ]);
  const servicesUrl = getLocalizedCanonicalUrl("pt-br", servicesPath);
  if (servicesUrl) entries.push({ url: servicesUrl });

  return entries;
}
