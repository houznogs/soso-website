import { LinkButton } from "@/components/ui/LinkButton";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CtaItem } from "@/lib/types/content";

interface CallToActionSectionProps {
  title: string;
  body: string;
  actions: CtaItem[];
}

export function CallToActionSection({
  title,
  body,
  actions,
}: CallToActionSectionProps) {
  return (
    <PageSection>
      <div className="mx-auto max-w-3xl rounded-3xl border border-orange-200 bg-orange-50/70 p-8 text-center md:p-10">
        <SectionHeading title={title} description={body} />

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {actions.map((action) => (
            <LinkButton
              key={action.href}
              href={action.href}
              label={action.label}
              variant={action.variant}
            />
          ))}
        </div>
      </div>
    </PageSection>
  );
}
