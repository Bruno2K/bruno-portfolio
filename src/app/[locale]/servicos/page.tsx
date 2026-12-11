import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/content/services";
import { localizePath, servicesPath } from "@/i18n/routing";
import { getDictionary } from "@/i18n/dictionaries";
import { createLocalizedPageMetadata } from "@/lib/metadata";

type ServicesPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (locale !== "pt-br") return {};

  const { site } = getDictionary(locale);
  return createLocalizedPageMetadata({
    title: services.title,
    description: services.description,
    path: servicesPath,
    locale,
    siteName: site.name,
    defaultTitle: site.ogTitle,
    translated: false,
  });
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  if (locale !== "pt-br") notFound();

  return (
    <main id="main" tabIndex={-1} className="section-block">
      <Container className="flex flex-col gap-16">
        <div className="flex max-w-[780px] flex-col gap-6">
          <h1 className="text-display">{services.title}</h1>
          <p className="text-lead">{services.description}</p>
        </div>
        <section className="flex flex-col gap-8">
          <SectionHeading title="O que você pode contratar" />
          <ul className="mid:grid-cols-3 grid gap-8">
            {services.offers.map((offer) => (
              <li
                key={offer.title}
                className="border-line flex flex-col gap-4 border-t pt-6"
              >
                <h3 className="text-h4">{offer.title}</h3>
                <p className="text-body">{offer.description}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="flex max-w-[780px] flex-col items-start gap-6">
          <SectionHeading title={services.contactTitle} />
          <p className="text-body">{services.contactDescription}</p>
          <Button href={localizePath(locale, "/contact")}>{services.contactLabel}</Button>
        </section>
        <section className="flex flex-col gap-8">
          <SectionHeading title="Exemplos do meu trabalho" />
          <ul className="mid:grid-cols-2 grid gap-8">
            {services.examples.map((example) => (
              <li
                key={example.slug}
                className="border-line flex flex-col gap-4 border-t pt-6"
              >
                <h3 className="text-h4">
                  <Link
                    href={localizePath(locale, `/projects/${example.slug}`)}
                    className="underline underline-offset-4"
                  >
                    {example.title}
                  </Link>
                </h3>
                <p className="text-body">{example.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </main>
  );
}
