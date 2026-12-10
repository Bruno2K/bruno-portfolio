import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { professionalCaseIds } from "@/content/professional-systems";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { experiencePath } from "@/i18n/routing";
import { createLocalizedPageMetadata } from "@/lib/metadata";

type ExperiencePageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { site, ui } = getDictionary(locale);
  return createLocalizedPageMetadata({
    title: ui.experiencePage.title,
    description: ui.experiencePage.description,
    path: experiencePath,
    locale,
    siteName: site.name,
    defaultTitle: site.ogTitle,
  });
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { experience, professionalCases, ui } = getDictionary(locale);
  const copy = ui.experiencePage;

  return (
    <main id="main" className="section-block">
      <Container>
        <h1 className="text-display max-w-[20ch]">{copy.title}</h1>
        <p className="text-lead mt-6 max-w-[60ch]">{copy.description}</p>

        <section className="mt-16" aria-labelledby="professional-case-studies">
          <h2 id="professional-case-studies" className="text-h2">
            {copy.cases}
          </h2>
          <ul className="mid:grid-cols-2 mt-8 grid gap-6">
            {professionalCaseIds.map((id) => {
              const { title, summary } = professionalCases[id];
              return (
                <li
                  key={id}
                  className="border-line rounded-[var(--radius-card)] border p-6"
                >
                  <a
                    href={`#${id}`}
                    className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
                  >
                    {title}
                  </a>
                  <p className="text-body mt-3">{summary}</p>
                </li>
              );
            })}
          </ul>

          <div className="mt-12">
            {professionalCaseIds.map((id) => {
              const { title, challenge, role, decision, outcome } = professionalCases[id];
              return (
                <article
                  key={id}
                  id={id}
                  className="border-line scroll-mt-[calc(var(--header-height)+12px)] border-t py-8"
                >
                  <h3 className="text-h3">{title}</h3>
                  <dl className="mid:grid-cols-2 mt-6 grid max-w-[1000px] gap-6">
                    {[
                      [copy.challenge, challenge],
                      [copy.role, role],
                      [copy.decision, decision],
                      [copy.outcome, outcome],
                    ].map(([label, text]) => (
                      <div key={label}>
                        <dt className="text-eyebrow">{label}</dt>
                        <dd className="text-body mt-2 max-w-[52ch]">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="career-timeline">
          <h2 id="career-timeline" className="text-h2">
            {copy.chronology}
          </h2>
          <ol className="border-line mt-8 border-t">
            {experience.map(({ period, title }) => (
              <li
                key={period}
                className="border-line mid:grid-cols-[200px_1fr] mid:gap-10 grid gap-3 border-b py-5"
              >
                <p className="text-eyebrow pt-1">{period}</p>
                <p className="text-h4">{title}</p>
              </li>
            ))}
          </ol>
        </section>
      </Container>
    </main>
  );
}
