import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { getExperience } from "../src/content/experience.ts";
import { professionalCases } from "../src/content/professional-cases.ts";
import { resumePath, site } from "../src/content/site.ts";
import { experienceCasePath, localizePath } from "../src/i18n/routing.ts";

test("both career timelines reference the same published cases", () => {
  const getCases = (locale: "en" | "pt-br") =>
    getExperience(locale).flatMap(({ cases }) => cases);
  const slugs = getCases("en");
  assert.deepEqual(getCases("pt-br"), slugs);
  assert.deepEqual([...slugs].sort(), professionalCases.map(({ slug }) => slug).sort());
});

test("the committed résumé has link annotations for the public contacts and cases", () => {
  const pdf = readFileSync(new URL(`../public${resumePath}`, import.meta.url), "latin1");
  assert.ok(pdf.startsWith("%PDF-"));
  const portfolio = "https://portfolio.brunoalgumacoisa.com";
  const cases = getExperience("en").flatMap(({ cases }) =>
    cases.map((slug) => `${portfolio}${localizePath("en", experienceCasePath(slug))}`),
  );
  for (const uri of [
    `mailto:${site.contactEmail}`,
    `${portfolio}/en`,
    site.social.github,
    site.social.linkedin,
    ...cases,
  ]) {
    assert.ok(pdf.includes(`/URI (${uri})`), `Missing PDF link for ${uri}`);
  }
});
