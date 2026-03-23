"use client";

import { useMemo, useState } from "react";

import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import type { GalleryItem } from "@/lib/types/content";

interface GalleryFilterProps {
  items: GalleryItem[];
}

const ALL_TAG = "all";

function formatTag(tag: string) {
  return tag.replace(/-/g, " ");
}

export function GalleryFilter({ items }: GalleryFilterProps) {
  const [activeTag, setActiveTag] = useState<string>(ALL_TAG);

  const tags = useMemo(() => {
    const uniqueTags = new Set<string>();

    items.forEach((item) => {
      item.tags.forEach((tag) => uniqueTags.add(tag));
    });

    return [ALL_TAG, ...Array.from(uniqueTags).sort()];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeTag === ALL_TAG) {
      return items;
    }

    return items.filter((item) => item.tags.includes(activeTag));
  }, [activeTag, items]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap justify-center gap-2 md:mb-8">
        {tags.map((tag) => {
          const active = tag === activeTag;

          return (
            <button
              key={tag}
              type="button"
              onClick={() => setActiveTag(tag)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium capitalize transition ${
                active
                  ? "bg-orange-500 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
              }`}
              aria-pressed={active}
            >
              {tag === ALL_TAG ? "All" : formatTag(tag)}
            </button>
          );
        })}
      </div>

      <GalleryGrid items={filteredItems} />
    </div>
  );
}
