import Image from "next/image";

import { LinkButton } from "@/components/ui/LinkButton";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FeaturedPhotoData } from "@/lib/types/content";

interface FeaturedPhotoSectionProps {
  featuredPhoto: FeaturedPhotoData;
}

export function FeaturedPhotoSection({
  featuredPhoto,
}: FeaturedPhotoSectionProps) {
  return (
    <PageSection className="py-6 md:py-8">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          title={featuredPhoto.title}
          description={featuredPhoto.caption}
        />

        <div className="mx-auto mt-6 w-full max-w-xl overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-xl ring-1 ring-black/5">
          <div className="relative aspect-square w-full">
            <Image
              src={featuredPhoto.image.src}
              alt={featuredPhoto.image.alt}
              fill
              sizes="(min-width: 1024px) 640px, (min-width: 768px) 70vw, 90vw"
              className="object-cover"
              priority
            />
          </div>
        </div>

        <p className="mx-auto mt-4 max-w-xl text-center text-sm text-gray-600 md:text-base">
          {featuredPhoto.note}
        </p>

        <div className="mt-5 flex justify-center">
          <LinkButton
            href="/gallery"
            label="Open Full Gallery"
            variant="secondary"
          />
        </div>
      </div>
    </PageSection>
  );
}
