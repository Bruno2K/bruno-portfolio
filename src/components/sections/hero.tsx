import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/container";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { resumePath } from "@/content/site";
import { selectedWorkAnchor } from "@/i18n/routing";
import type { Dictionary } from "@/i18n/types";

export function Hero({
  site,
  copy,
  emailLabel,
  resumeLabel,
}: {
  site: Dictionary["site"];
  copy: Dictionary["ui"]["home"];
  emailLabel: string;
  resumeLabel: string;
}) {
  return (
    <section id="top" className="pt-10 pb-8 max-[809px]:pt-8 max-[809px]:pb-6">
      <Container className="mid:grid-cols-[minmax(0,1fr)_minmax(0,0.72fr)] mid:gap-12 wide:gap-20 grid items-center gap-8">
        <div className="hero-rise flex max-w-[720px] flex-col items-start gap-5">
          <h1 className="text-display text-balance">{site.role}</h1>
          <p className="text-lead max-w-[52ch]">{site.lead}</p>
          <p className="text-muted text-sm font-medium">{site.location}</p>
          <Button href={`#${selectedWorkAnchor}`} icon="down">
            {copy.heroPrimary}
          </Button>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <li>
              <a
                href={site.social.linkedin}
                className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.contactEmail}`}
                className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
                aria-label={`${emailLabel} · ${site.contactEmail}`}
              >
                {site.contactEmail}
              </a>
            </li>
            <li>
              <a
                href={resumePath}
                hrefLang="en"
                className="nav-link inline-flex min-h-6 items-center underline underline-offset-4"
              >
                {resumeLabel}
              </a>
            </li>
          </ul>
        </div>
        <div className="hero-media-in mid:justify-self-end w-full max-w-[400px]">
          <MediaPlaceholder
            title={site.name}
            category={site.role}
            accent="wash"
            ratio="landscape"
            className="mid:aspect-square"
            image={{
              src: site.portrait.src,
              alt: site.portrait.alt,
              priority: true,
              sizes:
                "(max-width: 443px) calc(100vw - 44px), (max-width: 809px) 400px, (max-width: 1100px) 38vw, 400px",
              objectPosition: "object-[28%_16%]",
            }}
          />
        </div>
      </Container>
    </section>
  );
}
