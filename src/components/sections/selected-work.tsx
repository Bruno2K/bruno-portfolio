import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/config";
import {
  experienceCasePath,
  experiencePath,
  localizePath,
  projectsPath,
  selectedWorkAnchor,
} from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function SelectedWork({
  locale,
  copy,
}: {
  locale: Locale;
  copy: Dictionary["ui"];
}) {
  const { selectedCases } = copy.home;
  const cases = [
    { ...selectedCases.messaging, path: experienceCasePath("messaging-platform") },
    { ...selectedCases.neon, path: `${projectsPath}/neon-arsenal-market` },
  ];

  return (
    <section id={selectedWorkAnchor} className="section-block">
      <Container>
        <div
          id="professional-systems"
          className="scroll-mt-[calc(var(--header-height)+12px)]"
        >
          <SectionHeading title={copy.home.selectedWorkTitle} />
        </div>
        <div className="mid:grid-cols-2 mt-8 grid gap-6">
          {cases.map(({ path, title, context, challenge, contribution, outcome }) => (
            <article
              key={path}
              className="border-line bg-surface rounded-card flex flex-col items-start gap-5 border p-6"
            >
              <p className="text-eyebrow">{context}</p>
              <h3 className="text-h3">{title}</h3>
              <dl className="grid gap-4">
                {[
                  [copy.experiencePage.challenge, challenge],
                  [copy.experiencePage.role, contribution],
                  [copy.experiencePage.outcome, outcome],
                ].map(([label, description]) => (
                  <div key={label}>
                    <dt className="text-ink font-medium">{label}</dt>
                    <dd className="text-body mt-1">{description}</dd>
                  </div>
                ))}
              </dl>
              <Button
                href={localizePath(locale, path)}
                variant="secondary"
                icon="out"
                className="mt-auto"
              >
                {copy.projectCard.readStory}
                <span className="sr-only"> · {title}</span>
              </Button>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          <Button href={localizePath(locale, experiencePath)} variant="secondary">
            {copy.home.viewAllCaseStudies}
          </Button>
          <Button href={localizePath(locale, projectsPath)} variant="secondary">
            {copy.home.viewAllProjects}
          </Button>
        </div>
      </Container>
    </section>
  );
}
