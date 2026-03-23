import type { Metadata } from "next";

import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Soso’s personality, priorities, and the story behind this cozy cat website.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageSection>
      <div className="mx-auto max-w-3xl rounded-3xl border border-orange-100 bg-white/85 p-8 shadow-sm md:p-10">
        <SectionHeading
          title="About Soso"
          align="left"
          className="[&>p]:mx-0"
        />
        <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
          Soso is a thoughtful, expressive cat with a strong personal brand. Her
          core skills include strategic napping, elegant posing, and maintaining
          very high snack standards.
        </p>
        <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
          This website is her official digital home: warm, tidy, and focused on
          the things that matter most—photos, personality, and premium cat
          energy.
        </p>
      </div>
    </PageSection>
  );
}
