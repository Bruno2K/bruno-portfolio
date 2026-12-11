import assert from "node:assert/strict";
import test from "node:test";
import { en } from "../src/i18n/dictionaries/en.ts";
import { ptBr } from "../src/i18n/dictionaries/pt-br.ts";

const expectedEvidenceUrls = [
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/server/src/__tests__/checkout.concurrency.integration.test.ts#L24-L78",
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/adr/0002-paypal-webhook-reliability.md",
  "https://github.com/Bruno2K/neon-arsenal-market/blob/781b5daf5cf8d8d8ddb2d76ed444cbdbb63ee0f4/docs/performance/load-test-report-2026-09-10-catalog.md",
];

test("all four case openings retain outcomes and equivalent proof paths in both locales", () => {
  const slugs = ["neon-arsenal-market", "team-scrapbook", "amber", "precursor"];

  for (const slug of slugs) {
    const evidenceByLocale = [en, ptBr].map((dictionary) => {
      const project = dictionary.projects.find((entry) => entry.slug === slug);
      const opening = project?.caseOpening;
      assert.ok(project?.summary && opening, slug);
      assert.ok(
        opening.contribution && opening.decision && opening.outcome && opening.proof,
        slug,
      );
      assert.ok(opening.links.length, slug);

      if (slug === "neon-arsenal-market") {
        assert.match(opening.proof, /150 RPS.*GitHub Actions/);
        assert.ok(dictionary.neonDossier.guarantees.length >= 6);
        assert.ok(dictionary.neonDossier.reviewerProof.length >= 5);
        assert.ok(dictionary.neonDossier.evidenceGroups.length >= 4);
      }
      if (slug === "precursor") {
        assert.deepEqual(
          opening.links.map(({ href }) => href),
          ["#synthetic-reproduction"],
        );
        assert.ok(
          project.sections.some(
            (section) => "id" in section && section.id === "synthetic-reproduction",
          ),
        );
        assert.equal(project.liveUrl, undefined);
      }

      return opening.links.map(({ href }) => href);
    });

    assert.deepEqual(evidenceByLocale[0], evidenceByLocale[1], slug);
    if (slug === "neon-arsenal-market") {
      assert.deepEqual(evidenceByLocale[0], expectedEvidenceUrls);
    }
  }
});

test("header navigation has one localized contact entry point", () => {
  for (const dictionary of [en, ptBr]) {
    assert.equal(
      dictionary.nav.some((item) => item.href === "/contact"),
      false,
    );
    assert.ok(dictionary.ui.header.contact);
    assert.equal(
      dictionary.footerNav.some((item) => item.href === "/contact"),
      true,
    );
  }
});

test("Neon dossier exposes the same three integration-test references in both locales", () => {
  const expectedSuites = [
    "checkout.concurrency.integration.test.ts",
    "paypal.webhook.integration.test.ts",
    "outbox.integration.test.ts",
  ];

  const urlsByLocale = [en, ptBr].map((dictionary) => {
    const project = dictionary.projects.find(
      (entry) => entry.slug === "neon-arsenal-market",
    );
    const group = dictionary.neonDossier.evidenceGroups[0];
    assert.ok(group);
    const items = project?.evidence?.filter((item) =>
      group.labels.some((label) => label === item.label),
    );
    assert.ok(items);
    const urls = items.map((item) => item.href);
    assert.deepEqual(
      urls.map((url) => url.split("/").at(-1)),
      expectedSuites,
    );
    return urls;
  });

  assert.deepEqual(urlsByLocale[0], urlsByLocale[1]);
});
