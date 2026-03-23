import type { HomePageData } from "@/lib/types/content";

export const homePageData: HomePageData = {
  hero: {
    badge: "The official home of Soso",
    heading: "Meet",
    highlight: "Soso",
    emoji: "🐱",
    description:
      "A graceful house cat with strong opinions, dramatic side-eyes, and a full-time schedule that includes premium naps, strategic staring, and politely demanding snacks.",
  },
  intro: {
    title: "A cozy little internet corner for one very important cat",
    body: "Soso Is a Cat is a warm, playful, and polished home for Soso stories, portraits, and daily cat philosophy. Everything here is minimal, cute, and carefully curated.",
  },
  featuredPhoto: {
    title: "Featured Photo Preview",
    caption: "Today’s highlighted portrait: calm posture, excellent whisker alignment, and clear executive presence.",
    note: "Want more? Visit the gallery for the full Soso photo archive.",
    image: {
      src: "/soso.jpg",
      alt: "Soso the cat posing with regal confidence",
    },
  },
  quickFacts: {
    title: "Quick Facts & Personality",
    intro:
      "A fast briefing for new visitors who need to understand Soso immediately.",
    facts: [
      { label: "Full Name", value: "Soso" },
      { label: "Role", value: "Chief Comfort Officer" },
      { label: "Favorite Activity", value: "Sunbeam naps" },
      { label: "Snack Policy", value: "Prompt and generous" },
    ],
    personalityTags: [
      "Elegant",
      "Curious",
      "Opinionated",
      "Affectionate",
      "Snack-motivated",
    ],
  },
  cta: {
    title: "Explore more Soso",
    body: "Start with the gallery for maximum cuteness, or visit the about page for Soso’s backstory and standards.",
    actions: [
      { href: "/gallery", label: "View Gallery", variant: "primary" },
      { href: "/about", label: "About Soso", variant: "secondary" },
    ],
  },
};
