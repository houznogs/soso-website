import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { QuickFactsData } from "@/lib/types/content";

interface QuickFactsSectionProps {
  quickFacts: QuickFactsData;
}

export function QuickFactsSection({ quickFacts }: QuickFactsSectionProps) {
  return (
    <PageSection className="py-6 md:py-8">
      <div className="mx-auto max-w-5xl rounded-3xl border border-orange-100 bg-white/85 p-6 shadow-sm md:p-8">
        <SectionHeading
          title={quickFacts.title}
          description={quickFacts.intro}
          align="left"
          className="[&>p]:mx-0"
        />

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickFacts.facts.map((fact) => (
            <article
              key={fact.label}
              className="rounded-2xl border border-orange-100 bg-orange-50/60 p-4"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-orange-700">
                {fact.label}
              </p>
              <p className="mt-2 text-sm font-medium text-gray-800">
                {fact.value}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {quickFacts.personalityTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-medium text-gray-700"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </PageSection>
  );
}
