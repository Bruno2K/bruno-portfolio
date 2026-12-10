import assert from "node:assert/strict";
import test from "node:test";
import { professionalCases } from "../src/content/professional-cases.ts";
import { getCaseStudies, getNextProject } from "../src/content/projects.ts";
import { en } from "../src/i18n/dictionaries/en.ts";
import { ptBr } from "../src/i18n/dictionaries/pt-br.ts";
import { getLanguageSwitchPath, localizePath } from "../src/i18n/routing.ts";
import type { Dictionary } from "../src/i18n/types.ts";

function assertParity(left: unknown, right: unknown, path = "dictionary") {
  if (typeof left === "string") {
    assert.equal(typeof right, "string", `${path} must be a string`);
    assert.ok(left.trim(), `${path} English value must not be empty`);
    assert.ok((right as string).trim(), `${path} Portuguese value must not be empty`);
    return;
  }

  if (Array.isArray(left)) {
    assert.ok(Array.isArray(right), `${path} must be an array`);
    assert.equal(right.length, left.length, `${path} must have matching entries`);
    left.forEach((item, index) => assertParity(item, right[index], `${path}[${index}]`));
    return;
  }

  if (left && typeof left === "object") {
    assert.ok(
      right && typeof right === "object" && !Array.isArray(right),
      `${path} must be an object`,
    );
    const leftKeys = Object.keys(left).sort();
    const rightKeys = Object.keys(right as object).sort();
    assert.deepEqual(rightKeys, leftKeys, `${path} must have identical keys`);
    for (const key of leftKeys) {
      assertParity(
        (left as Record<string, unknown>)[key],
        (right as Record<string, unknown>)[key],
        `${path}.${key}`,
      );
    }
  }
}

test("English and Portuguese dictionaries have complete non-empty parity", () => {
  assertParity(en, ptBr);
});

test("confirmed preview and external evidence URLs are unchanged across locales", () => {
  for (const dictionary of [en, ptBr]) {
    assert.equal(
      dictionary.projects.find((project) => project.slug === "neon-arsenal-market")
        ?.liveUrl,
      "https://neon.brunoalgumacoisa.com/",
    );
    assert.equal(
      dictionary.projects.find((project) => project.slug === "team-scrapbook")?.liveUrl,
      "https://scrapbook.brunoalgumacoisa.com/",
    );
  }

  assert.deepEqual(
    ptBr.projects.map((project) => project.evidence?.map((item) => item.href)),
    en.projects.map((project) => project.evidence?.map((item) => item.href)),
  );
  assert.deepEqual(
    ptBr.sideProjects.map((project) => project.href),
    en.sideProjects.map((project) => project.href),
  );
  assert.deepEqual(ptBr.site.social, en.site.social);
});

test("case studies have the same index and next links in both locales", () => {
  const slugs = ["neon-arsenal-market", "team-scrapbook", "amber", "precursor"];
  const dictionaries: Dictionary[] = [en, ptBr];
  for (const { projects } of dictionaries) {
    const caseStudies = getCaseStudies([...projects].reverse());
    assert.deepEqual(
      caseStudies.map((project) => project.slug),
      slugs,
    );
    const precursor = caseStudies.find((project) => project.slug === "precursor");
    assert.ok(precursor);
    assert.equal(precursor.liveUrl, undefined);
    assert.equal(precursor.evidence, undefined);
    for (const [index, slug] of slugs.entries()) {
      assert.equal(
        getNextProject(slug, projects)?.slug,
        slugs[(index + 1) % slugs.length],
      );
    }
    for (const project of projects.filter((project) => !slugs.includes(project.slug))) {
      assert.equal(getNextProject(project.slug, projects), undefined);
    }
  }
});

test("professional navigation and stable case anchors work in both locales", () => {
  for (const [locale, otherLocale, dictionary] of [
    ["en", "pt-br", en],
    ["pt-br", "en", ptBr],
  ] as const) {
    const label = dictionary.ui.experiencePage.title;
    for (const items of [dictionary.nav, dictionary.footerNav]) {
      const experience = items.find((item) => item.label === label);
      assert.ok(experience);
      assert.equal(localizePath(locale, experience.href), `/${locale}/experience`);
    }

    for (const { slug } of professionalCases) {
      const href = localizePath(locale, `/experience#${slug}`);
      assert.equal(href, `/${locale}/experience#${slug}`);
      assert.equal(
        getLanguageSwitchPath(otherLocale, href),
        `/${otherLocale}/experience#${slug}`,
      );
    }
  }
});

test("personal projects use the same catalog destination in the menu and footer", () => {
  for (const [locale, label, dictionary] of [
    ["en", "Personal Projects", en],
    ["pt-br", "Projetos Pessoais", ptBr],
  ] as const) {
    for (const links of [dictionary.nav, dictionary.footerNav]) {
      const item = links.find((link) => link.label === label);
      assert.ok(item);
      assert.equal(localizePath(locale, item.href), `/${locale}/projects`);
    }
  }
});

test("recruiter selection distinguishes professional work from personal test evidence", () => {
  for (const [dictionary, production, controlled] of [
    [en, /production/i, /controlled tests/i],
    [ptBr, /produção/i, /testes controlados/i],
  ] as const) {
    const { messaging, neon } = dictionary.ui.home.selectedCases;
    assert.match(messaging.context, production);
    assert.match(neon.context, controlled);
    assert.equal(
      neon.title,
      dictionary.projects.find(({ slug }) => slug === "neon-arsenal-market")?.title,
    );
    const experiment = dictionary.sideProjects.find(
      ({ slug }) => slug === "pokedex-98-agent",
    );
    assert.equal(experiment?.href, "/projects/pokedex-98-agent");
  }
  assert.equal(en.site.contactEmail, ptBr.site.contactEmail);
});
