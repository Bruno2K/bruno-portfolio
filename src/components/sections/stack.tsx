import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillChip } from "@/components/ui/skill-chip";
import type { Dictionary } from "@/i18n/types";

export function Stack({ stack, title }: { stack: Dictionary["stack"]; title: string }) {
  return (
    <section className="section-block">
      <Container className="mid:grid-cols-2 grid items-start gap-6">
        <SectionHeading title={title} />
        <ul className="flex flex-wrap gap-3">
          {stack.map((item) => (
            <SkillChip key={item} label={item} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
