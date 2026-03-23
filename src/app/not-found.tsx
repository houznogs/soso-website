import { LinkButton } from "@/components/ui/LinkButton";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export default function NotFound() {
  return (
    <PageSection className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl rounded-3xl border border-orange-100 bg-white/85 p-8 text-center shadow-sm md:p-10">
        <p className="text-sm font-semibold uppercase tracking-wide text-orange-700">
          404
        </p>
        <SectionHeading
          title="Soso couldn’t find that page"
          description="The page may have moved, disappeared, or never existed. Let’s get you back to the cozy parts of the site."
          className="mt-2"
        />

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <LinkButton href="/" label="Back Home" variant="primary" />
          <LinkButton
            href="/gallery"
            label="Open Gallery"
            variant="secondary"
          />
        </div>
      </div>
    </PageSection>
  );
}
