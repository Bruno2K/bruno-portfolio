import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/ui/faq-list";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/config";
import { localizePath } from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function Faq({
  locale,
  faq,
  copy,
}: {
  locale: Locale;
  faq: Dictionary["faq"];
  copy: Dictionary["ui"]["home"];
}) {
  return (
    <section className="section-block border-line border-t">
      <Container className="mid:grid-cols-2 grid gap-6">
        <div className="flex flex-col items-start gap-5">
          <SectionHeading title={copy.evidenceTitle} />
          <Button
            href={localizePath(locale, "/side-projects")}
            variant="secondary"
            icon="out"
          >
            {copy.allSideProjects}
          </Button>
        </div>
        <FaqList items={faq} />
      </Container>
    </section>
  );
}
