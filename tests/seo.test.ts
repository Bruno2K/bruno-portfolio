import assert from "node:assert/strict";
import test from "node:test";
import { professionalCases } from "../src/content/professional-cases.ts";
import { htmlLanguages, locales } from "../src/i18n/config.ts";
import { experienceCasePath, localizePath } from "../src/i18n/routing.ts";
import { en } from "../src/i18n/dictionaries/en.ts";

process.env.NEXT_PUBLIC_SITE_URL = "https://portfolio.example";

test("localized metadata uses self-canonicals and reciprocal language alternates", async () => {
  const { createLocalizedPageMetadata } = await import("../src/lib/metadata.ts");
  const metadata = createLocalizedPageMetadata({
    title: "Projects",
    description: "Inspectable engineering work.",
    path: "/projects",
    locale: "pt-br",
    siteName: "Bruno Ferreira",
    defaultTitle: "Bruno Ferreira — Engenheiro de Software Sênior",
  });

  assert.equal(
    metadata.alternates?.canonical,
    "https://portfolio.example/pt-br/projects",
  );
  assert.deepEqual(metadata.alternates?.languages, {
    en: "https://portfolio.example/en/projects",
    "pt-BR": "https://portfolio.example/pt-br/projects",
    "x-default": "https://portfolio.example/projects",
  });
  assert.equal(
    metadata.openGraph && "locale" in metadata.openGraph
      ? metadata.openGraph.locale
      : undefined,
    "pt_BR",
  );
});

test("each case uses localized copy, a self-canonical, and reciprocal alternates", async () => {
  const { createLocalizedPageMetadata } = await import("../src/lib/metadata.ts");
  const origin = "https://portfolio.example";

  for (const { slug, copy } of professionalCases) {
    const path = experienceCasePath(slug);
    for (const locale of locales) {
      const { title, summary } = copy[locale];
      const metadata = createLocalizedPageMetadata({
        title,
        description: summary,
        path,
        locale,
        siteName: en.site.name,
        defaultTitle: en.site.ogTitle,
      });

      assert.equal(metadata.title, title);
      assert.equal(metadata.description, summary);
      assert.equal(metadata.alternates?.canonical, origin + localizePath(locale, path));
      assert.deepEqual(metadata.alternates?.languages, {
        en: origin + localizePath("en", path),
        "pt-BR": origin + localizePath("pt-br", path),
        "x-default": origin + path,
      });
    }
  }
});

test("localized sitemap contains both languages and reciprocal alternates", async () => {
  const { createLocalizedSitemap } = await import("../src/i18n/seo.ts");
  const entries = createLocalizedSitemap(["/", "/projects/neon-arsenal-market"]);

  assert.equal(entries.length, 4);
  assert.deepEqual(
    entries.map((entry) => entry.url),
    [
      "https://portfolio.example/en",
      "https://portfolio.example/pt-br",
      "https://portfolio.example/en/projects/neon-arsenal-market",
      "https://portfolio.example/pt-br/projects/neon-arsenal-market",
    ],
  );
  for (const entry of entries) {
    assert.ok(entry.alternates?.languages?.en);
    assert.ok(entry.alternates?.languages?.["pt-BR"]);
    assert.ok(entry.alternates?.languages?.["x-default"]);
  }
});

test("sitemap covers every public static and dynamic route in both languages", async () => {
  const { default: sitemap } = await import("../src/app/sitemap.ts");
  const paths = [
    "/",
    "/experience",
    ...professionalCases.map(({ slug }) => `/experience/${slug}`),
    "/projects",
    "/side-projects",
    "/contact",
    ...en.projects.map((project) => `/projects/${project.slug}`),
    ...en.sideProjects.map((project) => `/side-projects/${project.slug}`),
  ];
  const entries = sitemap();

  assert.equal(entries.length, paths.length * 2 + 1);
  assert.ok(
    entries.some(({ url }) => url === "https://portfolio.example/pt-br/servicos"),
  );
  for (const path of paths) {
    const enUrl = `https://portfolio.example/en${path === "/" ? "" : path}`;
    const ptBrUrl = `https://portfolio.example/pt-br${path === "/" ? "" : path}`;
    for (const url of [enUrl, ptBrUrl]) {
      const entry = entries.find((candidate) => candidate.url === url);
      assert.deepEqual(entry?.alternates?.languages, {
        en: enUrl,
        "pt-BR": ptBrUrl,
        "x-default": `https://portfolio.example${path}`,
      });
    }
  }
});

test("HTML language values match the semantic locales", () => {
  assert.deepEqual(htmlLanguages, { en: "en", "pt-br": "pt-BR" });
});

test("social image alt text follows the route locale", async () => {
  const { getSocialImageAlt } = await import("../src/lib/metadata.ts");

  assert.equal(
    getSocialImageAlt("en"),
    "Bruno Ferreira — Software Engineering Portfolio",
  );
  assert.equal(
    getSocialImageAlt("pt-br"),
    "Bruno Ferreira — Portfólio de Engenharia de Software",
  );
  assert.equal(getSocialImageAlt("unsupported"), getSocialImageAlt("en"));
});
