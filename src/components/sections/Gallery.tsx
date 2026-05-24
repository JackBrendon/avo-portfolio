import Image from "next/image";

import { sanityImageUrl } from "@/lib/image";
import type { GalleryItem } from "@/lib/types";

const kindLabel: Record<string, string> = {
  post: "Post",
  article: "Article",
  video: "Video",
  design: "Design",
  event: "Event",
  other: "Work",
};

export function Gallery({ items }: { items: GalleryItem[] }) {
  if (!items.length) return null;

  return (
    <section
      id="gallery"
      className="border-b border-[var(--border)]/50 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="eyebrow">/ 04 — gallery</div>
            <h2 className="section-h2">Selected work</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-[var(--muted)] md:block">
            Threads, articles, designs and events.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const imgUrl = sanityImageUrl(item.image, { w: 800 });
            return (
              <a
                key={item._id}
                href={item.link || "#"}
                target={item.link ? "_blank" : undefined}
                rel={item.link ? "noopener noreferrer" : undefined}
                className="card group relative block overflow-hidden p-0"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--background-elevated)]">
                  {imgUrl ? (
                    <Image
                      src={imgUrl}
                      alt={item.title || "Gallery item"}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_30%,rgba(158,210,93,0.18),transparent_70%)] p-6 text-center">
                      <span className="text-xs uppercase tracking-widest text-[var(--accent)]">
                        {kindLabel[item.kind || "other"] || "Work"}
                      </span>
                      <p className="text-base font-medium leading-snug text-[var(--foreground)]">
                        {item.title || "Untitled"}
                      </p>
                    </div>
                  )}
                  {imgUrl && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="line-clamp-1 text-sm font-semibold text-white">
                          {item.title || "Untitled"}
                        </h3>
                        <span className="chip-muted shrink-0 !border-white/10 !bg-white/10 !text-white">
                          {kindLabel[item.kind || "other"] || "Work"}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
