import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { professionalCases } from "@/content/professional-cases";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { experienceCasePath, experiencePath, localizePath } from "@/i18n/routing";
import { createLocalizedPageMetadata } from "@/lib/metadata";

type CasePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return professionalCases.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const caseStudy = professionalCases.find((item) => item.slug === slug);
  if (!isLocale(locale) || !caseStudy) notFound();

  const { site } = getDictionary(locale);
  const { title, summary } = caseStudy.copy[locale];

  return createLocalizedPageMetadata({
    title,
    description: summary,
    path: experienceCasePath(slug),
    locale,
    siteName: site.name,
    defaultTitle: site.ogTitle,
  });
}

export default async function CasePage({ params }: CasePageProps) {
  const { locale, slug } = await params;
  const caseStudy = professionalCases.find((item) => item.slug === slug);
  if (!isLocale(locale) || !caseStudy) notFound();

  const { ui } = getDictionary(locale);
  const labels = ui.experiencePage;
  const details = caseStudy.copy[locale];
  const flow = details.flowLabels ?? labels;
  const decisionSections = [
    {
      heading: details.retrospective ? labels.historicalDecision : labels.decisions,
      decisions: details.decisions,
    },
  ];
  if (details.retrospective) {
    decisionSections.push({
      heading: labels.retrospective,
      decisions: details.retrospective,
    });
  }
  const next =
    professionalCases[
      (professionalCases.indexOf(caseStudy) + 1) % professionalCases.length
    ];
  const linkClass = "inline-flex min-h-6 items-center underline underline-offset-4";

  return (
    <main id="main" tabIndex={-1} className="section-block">
      <Container className="max-w-[820px]">
        <article className="flex flex-col gap-12">
          <header>
            <Link
              href={localizePath(locale, `${experiencePath}#${slug}`)}
              className={`nav-link ${linkClass}`}
            >
              {labels.back}
            </Link>
            <h1 className="text-display mt-6">{details.title}</h1>
            <p className="text-lead mt-6 max-w-[60ch]">{details.introduction}</p>
          </header>

          <section className="border-line bg-wash rounded-[var(--radius-card)] border p-6">
            <h2 className="text-h3">{labels.overview}</h2>
            <dl className="mt-6 grid gap-6">
              {[
                [labels.challenge, details.problem],
                [labels.role, details.contribution],
                [labels.outcome, details.outcome],
              ].map(([label, description]) => (
                <div key={label}>
                  <dt className="text-eyebrow">{label}</dt>
                  <dd className="text-body mt-2">{description}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="border-line border-t pt-8">
            <h2 className="text-h3">{details.flowLabels?.title ?? labels.flow}</h2>
            <div className="mid:grid-cols-2 mt-6 grid gap-6">
              {[
                { title: flow.before, steps: details.before },
                { title: flow.after, steps: details.after },
              ].map(({ title, steps }) => (
                <div
                  key={title}
                  className="border-line rounded-[var(--radius-card)] border p-6"
                >
                  <h3 className="text-h4">{title}</h3>
                  <ol className="text-body mt-4 list-decimal space-y-3 ps-6">
                    {steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {decisionSections.map(({ heading, decisions }) => (
            <section key={heading} className="border-line border-t pt-8">
              <h2 className="text-h3">{heading}</h2>
              <div className="mt-6 grid gap-6">
                {decisions.map(({ title, explanation }) => (
                  <div key={title}>
                    <h3 className="text-h4">{title}</h3>
                    <p className="text-body mt-3">{explanation}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}

          <section
            id="failure-scenario"
            className="border-line scroll-mt-[calc(var(--header-height)+12px)] rounded-[var(--radius-card)] border p-6"
          >
            <h2 className="text-h3">{details.failure.heading ?? labels.failure}</h2>
            <h3 className="text-h4 mt-4">{details.failure.title}</h3>
            <ol className="text-body mt-4 list-decimal space-y-3 ps-6">
              {details.failure.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="text-body border-accent mt-6 border-s-2 ps-4">
              {details.failure.boundary}
            </p>
          </section>

          <section className="border-line border-t pt-8">
            <h2 className="text-h3">{labels.evidence}</h2>
            <p className="text-body mt-3">{details.evidence}</p>
          </section>
        </article>

        <nav
          aria-label={labels.cases}
          className="border-line mt-12 flex flex-wrap items-end justify-between gap-6 border-t pt-8"
        >
          <Link
            href={localizePath(locale, `${experiencePath}#${slug}`)}
            className={`nav-link ${linkClass}`}
          >
            {labels.back}
          </Link>
          {next && next !== caseStudy ? (
            <div>
              <p className="text-eyebrow">{labels.next}</p>
              <Link
                href={localizePath(locale, experienceCasePath(next.slug))}
                className={`mt-2 ${linkClass}`}
              >
                {next.copy[locale].title}
              </Link>
            </div>
          ) : null}
        </nav>
      </Container>
    </main>
  );
}
