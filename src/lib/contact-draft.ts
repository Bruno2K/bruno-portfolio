import type { Dictionary } from "../i18n/types.ts";

type DraftLabels = Pick<
  Dictionary["ui"]["contact"]["form"],
  "subjectPrefix" | "bodyName" | "bodyEmail"
>;

export function contactDraftUrl(
  recipient: string,
  formData: FormData,
  labels: DraftLabels,
) {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const subject = `${labels.subjectPrefix} ${name}`;
  const body = [
    `${labels.bodyName}: ${name}`,
    `${labels.bodyEmail}: ${email}`,
    "",
    message,
  ].join("\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
