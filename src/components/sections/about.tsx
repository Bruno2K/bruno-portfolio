import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/config";
import { experiencePath, localizePath } from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function About({
  locale,
  about,
  linkLabel,
}: {
  locale: Locale;
  about: Dictionary["about"];
  linkLabel: string;
}) {
  return (
    <section id="about" className="section-block border-line border-y">
      <Container className="mid:grid-cols-2 grid gap-6">
        <div id="experience" className="scroll-mt-[calc(var(--header-height)+12px)]">
          <SectionHeading title={about.heading} />
        </div>
        <div className="flex max-w-[52ch] flex-col items-start gap-5">
          <p className="text-body">{about.summary}</p>
          <Button
            href={localizePath(locale, `${experiencePath}#career-timeline`)}
            variant="secondary"
            icon="out"
          >
            {linkLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
