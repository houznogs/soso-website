import Image from "next/image";

import type { GalleryItem } from "@/lib/types/content";

interface GalleryCardProps {
  item: GalleryItem;
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GalleryCard({ item }: GalleryCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-sm">
      <div className="relative aspect-square w-full">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-gray-600">{item.note}</p>

        {item.date ? (
          <p className="mt-2 text-xs font-medium uppercase tracking-wide text-gray-500">
            {formatDate(item.date)}
          </p>
        ) : null}

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <span
              key={`${item.id}-${tag}`}
              className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-medium text-orange-700"
            >
              {tag.replace(/-/g, " ")}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
