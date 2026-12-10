import assert from "node:assert/strict";
import test from "node:test";
import { en } from "../src/i18n/dictionaries/en.ts";
import { ptBr } from "../src/i18n/dictionaries/pt-br.ts";
import { contactDraftUrl } from "../src/lib/contact-draft.ts";

test("contact form builds a localized draft for the approved public address", () => {
  const formData = new FormData();
  formData.set("name", "  Ana São & Co  ");
  formData.set("email", "  ana+work@example.com ");
  formData.set("message", " First line\nSubject? #2 ");

  for (const { site, ui } of [en, ptBr]) {
    const copy = ui.contact.form;
    const draft = new URL(contactDraftUrl(site.contactEmail, formData, copy));
    assert.equal(draft.protocol, "mailto:");
    assert.equal(site.contactEmail, "brunop2.ferreira@gmail.com");
    assert.equal(draft.pathname, site.contactEmail);
    assert.deepEqual([...draft.searchParams.keys()], ["subject", "body"]);
    assert.equal(draft.searchParams.get("subject"), `${copy.subjectPrefix} Ana São & Co`);
    assert.equal(
      draft.searchParams.get("body"),
      `${copy.bodyName}: Ana São & Co\n${copy.bodyEmail}: ana+work@example.com\n\nFirst line\nSubject? #2`,
    );
  }
});
