import type { Metadata } from "next";

import { CallToActionSection } from "@/components/home/CallToActionSection";
import { FeaturedPhotoSection } from "@/components/home/FeaturedPhotoSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { QuickFactsSection } from "@/components/home/QuickFactsSection";
import { homePageData } from "@/data/home";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Home",
  description:
    "Meet Soso, browse her featured photos, and explore the cutest cat corner on the internet.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection hero={homePageData.hero} />
      <IntroSection intro={homePageData.intro} />
      <FeaturedPhotoSection featuredPhoto={homePageData.featuredPhoto} />
      <QuickFactsSection quickFacts={homePageData.quickFacts} />
      <CallToActionSection
        title={homePageData.cta.title}
        body={homePageData.cta.body}
        actions={homePageData.cta.actions}
      />
    </>
  );
}
