import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { Stack } from "@/components/sections/stack";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizePath } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { site, about, faq, stack, ui } = getDictionary(locale);

  return (
    <main id="main" tabIndex={-1}>
      <Hero
        site={site}
        copy={ui.home}
        emailLabel={ui.footer.email}
        resumeLabel={ui.resumeLink}
      />
      <SelectedWork locale={locale} copy={ui} />
      <About locale={locale} about={about} linkLabel={ui.home.viewCareer} />
      <Stack stack={stack} title={ui.home.stackTitle} />
      <Faq locale={locale} faq={faq} copy={ui.home} />
      <section className="section-block border-line border-t">
        <Container className="flex flex-wrap items-center justify-between gap-6">
          <SectionHeading title={ui.home.contactTitle} />
          <Button href={localizePath(locale, "/contact")} icon="out">
            {ui.header.contact}
          </Button>
        </Container>
      </section>
    </main>
  );
}
