import type { GalleryPageData } from "@/lib/types/content";

export const galleryPageData: GalleryPageData = {
  title: "Soso Gallery",
  description:
    "A curated collection of Soso moments: soft lighting, perfect whiskers, and serious cat charisma.",
  items: [
    {
      id: "official-portrait",
      title: "Official Portrait",
      note: "Calm expression, perfect posture, supreme confidence.",
      tags: ["portrait", "featured", "indoor"],
      date: "2026-03-12",
      image: {
        src: "/soso.jpg",
        alt: "Soso official portrait",
      },
    },
    {
      id: "window-watch",
      title: "Window Watch Shift",
      note: "Neighborhood surveillance, fully focused and fluffy.",
      tags: ["daily-life", "indoor"],
      date: "2026-02-21",
      image: {
        src: "/soso.jpg",
        alt: "Soso watching the world from the window",
      },
    },
    {
      id: "nap-hour",
      title: "Professional Nap Hour",
      note: "Peak comfort form, zero compromises.",
      tags: ["sleep", "daily-life"],
      image: {
        src: "/soso.jpg",
        alt: "Soso curled up during nap time",
      },
    },
    {
      id: "snack-inspection",
      title: "Snack Quality Inspection",
      note: "Strict standards applied before approval.",
      tags: ["snacks", "personality"],
      date: "2026-01-08",
      image: {
        src: "/soso.jpg",
        alt: "Soso inspecting snack options",
      },
    },
  ],
};
