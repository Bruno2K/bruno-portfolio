import assert from "node:assert/strict";
import test from "node:test";
import {
  homepageProfessionalCases,
  professionalCases,
} from "../src/content/professional-cases.ts";
import { locales } from "../src/i18n/config.ts";
import {
  experienceCasePath,
  getLanguageSwitchPath,
  localizePath,
} from "../src/i18n/routing.ts";

test("professional cases keep stable, unique slugs and complete copy for both locales", () => {
  const slugs = professionalCases.map(({ slug }) => slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(slugs, [
    "messaging-platform",
    "feedback-automation",
    "manufacturing-operations",
    "legal-document-ai",
    "realtime-operations",
    "mvp-scope-leadership",
  ]);

  for (const { slug, copy } of professionalCases) {
    assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.deepEqual(Object.keys(copy).sort(), [...locales].sort());
    for (const locale of locales) {
      const {
        title,
        summary,
        introduction,
        problem,
        contribution,
        outcome,
        before,
        after,
        decisions,
        failure,
        evidence,
      } = copy[locale];
      assert.ok(title && summary && introduction && evidence);
      assert.ok(problem && contribution && outcome);
      assert.ok(before.length && after.length);
      assert.ok(decisions.length >= 2);
      assert.ok(failure.steps.length && failure.boundary);
    }
    assert.notEqual(copy.en.summary, copy["pt-br"].summary);
  }
});

test("the homepage keeps the three established case studies in order", () => {
  assert.deepEqual(
    homepageProfessionalCases.map(({ slug }) => slug),
    ["messaging-platform", "feedback-automation", "manufacturing-operations"],
  );
});

test("language switching keeps the case slug, query, and section anchor", () => {
  for (const { slug } of professionalCases) {
    const path = experienceCasePath(slug);
    assert.equal(path, `/experience/${slug}`);

    const location = `${path}?from=portfolio#failure-scenario`;
    const enUrl = localizePath("en", location);
    const ptBrUrl = localizePath("pt-br", location);
    assert.equal(enUrl, `/en${location}`);
    assert.equal(ptBrUrl, `/pt-br${location}`);
    assert.equal(getLanguageSwitchPath("pt-br", enUrl), ptBrUrl);
    assert.equal(getLanguageSwitchPath("en", ptBrUrl), enUrl);
  }
});
