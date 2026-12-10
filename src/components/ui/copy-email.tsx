"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/types";

type CopyEmailProps = {
  email: string;
  copy: Pick<
    Dictionary["ui"]["contact"],
    "copyEmail" | "emailCopied" | "copyEmailFallback"
  >;
};

export function CopyEmail({ email, copy }: CopyEmailProps) {
  const [status, setStatus] = useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus(copy.emailCopied);
    } catch {
      setStatus(copy.copyEmailFallback);
    }
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <a
        href={`mailto:${email}`}
        className="nav-link min-h-6 font-medium break-all underline underline-offset-4 select-text"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copyAddress}
        className="rounded-chip border-line bg-surface text-ink hover:border-ink hover:bg-wash min-h-11 border px-[22px] text-sm font-medium transition-colors"
      >
        {copy.copyEmail}
      </button>
      <p role="status" className="text-muted text-sm">
        {status}
      </p>
    </div>
  );
}
