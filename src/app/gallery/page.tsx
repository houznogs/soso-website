import type { Metadata } from "next";

import { GalleryFilter } from "@/components/gallery/GalleryFilter";
import { PageSection } from "@/components/ui/PageSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryPageData } from "@/data/gallery";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Browse Soso’s photo gallery with curated moments of whiskers, elegance, and cat confidence.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <PageSection>
      <div className="mb-8">
        <SectionHeading
          title={galleryPageData.title}
          description={galleryPageData.description}
        />
      </div>

      <GalleryFilter items={galleryPageData.items} />
    </PageSection>
  );
}
