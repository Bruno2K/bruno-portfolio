import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { homepageProfessionalCases } from "@/content/professional-cases";
import type { Locale } from "@/i18n/config";
import { experienceCasePath, localizePath } from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function ProfessionalSystems({
  locale,
  copy,
}: {
  locale: Locale;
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
            {homepageProfessionalCases.map(({ slug, copy: caseCopy }) => {
              const { title, summary } = caseCopy[locale];
              return (
                <article
                  key={slug}
                  className="border-line rounded-[var(--radius-card)] border p-6"
                >
                  <h3 className="text-h4">
                    <Link
                      href={localizePath(locale, experienceCasePath(slug))}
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
        </Reveal>
      </Container>
    </section>
  );
}
