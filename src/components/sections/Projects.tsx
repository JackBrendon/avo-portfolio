import Image from "next/image";

import { sanityImageUrl } from "@/lib/image";
import type { Project } from "@/lib/types";

export function Projects({ items }: { items: Project[] }) {
  if (!items.length) return null;

  return (
    <section
      id="projects"
      className="border-b border-[var(--border)]/50 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="eyebrow">/ 03 — projects</div>
            <h2 className="section-h2">Projects I work with</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-[var(--muted)] md:block">
            Web3 protocols I&apos;ve helped grow as an ambassador or contributor.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => {
            const logoUrl = sanityImageUrl(p.logo, { w: 120 });
            return (
              <a
                key={p._id}
                href={p.link || "#"}
                target={p.link ? "_blank" : undefined}
                rel={p.link ? "noopener noreferrer" : undefined}
                className="card group flex h-full flex-col gap-4 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--background-elevated)]">
                    {logoUrl ? (
                      <Image
                        src={logoUrl}
                        alt={p.name || "Project"}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-base font-semibold text-[var(--accent)]">
                        {(p.name || "?").slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {p.featured && (
                      <span className="chip">
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3 w-3"
                          fill="currentColor"
                          aria-hidden
                        >
                          <path d="M12 2 14.6 8.6 21.5 9.2l-5.3 4.6 1.6 6.8L12 17.3l-5.8 3.3 1.6-6.8L2.5 9.2l6.9-.6L12 2Z" />
                        </svg>
                        Featured
                      </span>
                    )}
                    {p.status === "active" ? (
                      <span className="chip-muted">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        Active
                      </span>
                    ) : (
                      <span className="chip-muted opacity-70">Past</span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col">
                  <h3 className="text-lg font-semibold text-[var(--foreground)] transition-colors group-hover:text-[var(--accent)]">
                    {p.name || "Untitled"}
                  </h3>
                  {p.tagline && (
                    <p className="mt-1 text-sm text-[var(--muted-strong)]">
                      {p.tagline}
                    </p>
                  )}
                </div>

                {p.description && (
                  <p className="text-sm leading-relaxed text-[var(--muted)]">
                    {p.description}
                  </p>
                )}

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {p.category && (
                      <span className="chip-muted">{p.category}</span>
                    )}
                    {p.tags?.slice(0, 2).map((t) => (
                      <span key={t} className="chip-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  {p.link && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent)]">
                      Open
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden
                      >
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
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
