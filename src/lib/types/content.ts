export interface HeroData {
  badge: string;
  heading: string;
  highlight: string;
  emoji: string;
  description: string;
}

export interface IntroData {
  title: string;
  body: string;
}

export interface FeaturedPhotoData {
  title: string;
  caption: string;
  note: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface QuickFactItem {
  label: string;
  value: string;
}

export interface QuickFactsData {
  title: string;
  intro: string;
  facts: QuickFactItem[];
  personalityTags: string[];
}

export interface CtaItem {
  href: string;
  label: string;
  variant: "primary" | "secondary";
}

export interface HomePageData {
  hero: HeroData;
  intro: IntroData;
  featuredPhoto: FeaturedPhotoData;
  quickFacts: QuickFactsData;
  cta: {
    title: string;
    body: string;
    actions: CtaItem[];
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  note: string;
  tags: string[];
  date?: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface GalleryPageData {
  title: string;
  description: string;
  items: GalleryItem[];
}
