import Link from "next/link";
import type { ExperiencePhase } from "@/content/experience";
import { professionalCases } from "@/content/professional-cases";
import type { Locale } from "@/i18n/config";
import { experienceCasePath, localizePath } from "@/i18n/routing";

export function ExperienceItem({
  phase: { period, title, summary, cases },
  locale,
}: {
  phase: ExperiencePhase;
  locale: Locale;
}) {
  return (
    <li className="border-line mid:grid-cols-[200px_1fr] mid:gap-10 grid gap-3 border-b py-5">
      <p className="text-eyebrow pt-1">{period}</p>
      <div className="flex flex-col gap-3">
        <h3 className="text-h4">{title}</h3>
        <p className="text-body max-w-[60ch]">{summary}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {cases.map((slug) => {
            const caseStudy = professionalCases.find((entry) => entry.slug === slug);
            if (!caseStudy) return null;
            return (
              <li key={slug}>
                <Link
                  href={localizePath(locale, experienceCasePath(slug))}
                  className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
                >
                  {caseStudy.copy[locale].title}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
