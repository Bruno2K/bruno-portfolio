import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { professionalCaseIds } from "@/content/professional-systems";
import type { Locale } from "@/i18n/config";
import { experiencePath, localizePath } from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function ProfessionalSystems({
  locale,
  systems,
  cases,
  copy,
}: {
  locale: Locale;
  cases: Dictionary["professionalCases"];
  systems: Dictionary["professionalSystems"];
  copy: Dictionary["ui"]["home"];
}) {
  return (
    <section id="professional-systems" className="section-block pt-0">
      <Container>
        <Reveal>
          <SectionHeading
            index={copy.professionalSystemsIndex}
            title={copy.professionalSystemsTitle}
          />
          <p className="text-lead mt-6 max-w-[68ch]">{copy.professionalSystemsIntro}</p>
          <div className="mid:grid-cols-2 mt-12 grid gap-6">
            {professionalCaseIds.map((id) => {
              const { title, summary } = cases[id];
              return (
                <article
                  key={id}
                  className="border-line rounded-[var(--radius-card)] border p-6"
                >
                  <h3 className="text-h4">
                    <Link
                      href={localizePath(locale, `${experiencePath}#${id}`)}
                      className="inline-flex min-h-6 items-center underline underline-offset-4"
                    >
                      {title}
                    </Link>
                  </h3>
                  <p className="text-body mt-3">{summary}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-6 grid gap-6">
            {systems.map((system) => (
              <article
                key={system.title}
                className="border-line flex flex-col rounded-[var(--radius-card)] border p-6"
              >
                <p className="text-eyebrow">{system.domain}</p>
                <h3 className="text-h4 mt-4">{system.title}</h3>
                <dl className="mid:grid-cols-2 mt-8 grid gap-6">
                  <div>
                    <dt className="text-eyebrow">{copy.businessProblem}</dt>
                    <dd className="text-body mt-2 text-[15px]">{system.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow">{copy.myRole}</dt>
                    <dd className="text-body mt-2 text-[15px]">{system.role}</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow">{copy.technicalApproach}</dt>
                    <dd className="text-body mt-2 text-[15px]">{system.approach}</dd>
                  </div>
                  <div>
                    <dt className="text-eyebrow">{copy.delivery}</dt>
                    <dd className="text-body mt-2 text-[15px]">{system.delivery}</dd>
                  </div>
                </dl>
                <p className="text-muted border-line mt-8 border-t pt-5 text-[13px] leading-5">
                  {system.evidenceBoundary}
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
