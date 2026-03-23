import type { HeroData } from "@/lib/types/content";

import { PageSection } from "@/components/ui/PageSection";

interface HeroSectionProps {
  hero: HeroData;
}

export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <PageSection className="pb-6 pt-10 md:pb-8 md:pt-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-3 inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-medium text-orange-700">
          {hero.badge}
        </p>
        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl">
          {hero.heading}{" "}
          <span className="text-orange-500">{hero.highlight}</span> {hero.emoji}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-gray-600">
          {hero.description}
        </p>
      </div>
    </PageSection>
  );
}
