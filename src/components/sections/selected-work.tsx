import Link from "next/link";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/ui/project-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCaseStudies } from "@/content/projects";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

export function SelectedWork({
  locale,
  projects,
  copy,
}: {
  locale: Locale;
  projects: Dictionary["projects"];
  copy: Dictionary["ui"];
}) {
  const featuredProjects = getCaseStudies(projects).slice(0, 2);
  return (
    <section id="projects" className="section-block">
      <Container>
        <Reveal>
          <SectionHeading
            index={copy.home.selectedWorkIndex}
            title={copy.home.selectedWorkTitle}
          />
          <div className="mid:grid-cols-2 mid:gap-8 mt-12 grid gap-16">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                copy={copy.projectCard}
              />
            ))}
          </div>
          <p className="mt-8">
            <Link
              href={`/${locale}/projects`}
              className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
            >
              {copy.home.viewAllCaseStudies}
            </Link>
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
