import type { IntroData } from "@/lib/types/content";

import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface IntroSectionProps {
  intro: IntroData;
}

export function IntroSection({ intro }: IntroSectionProps) {
  return (
    <PageSection className="py-6 md:py-8">
      <div className="mx-auto max-w-3xl rounded-3xl border border-orange-100 bg-white/80 p-6 shadow-sm md:p-8">
        <SectionHeading
          title={intro.title}
          description={intro.body}
          align="left"
          className="[&>p]:mx-0"
        />
      </div>
    </PageSection>
  );
}
