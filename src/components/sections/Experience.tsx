import Image from "next/image";

import { sanityImageUrl } from "@/lib/image";
import type { Experience as ExperienceType } from "@/lib/types";

export function Experience({ items }: { items: ExperienceType[] }) {
  if (!items.length) return null;

  return (
    <section
      id="experience"
      className="border-b border-[var(--border)]/50 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <div className="eyebrow">/ 02 — experience</div>
            <h2 className="section-h2">Where I&apos;ve been an ambassador</h2>
          </div>
          <p className="hidden max-w-sm text-sm text-[var(--muted)] md:block">
            Selected roles in crypto projects. Active campaigns are highlighted.
          </p>
        </div>

        <ol className="relative space-y-4 before:absolute before:left-[19px] before:top-2 before:h-[calc(100%-16px)] before:w-px before:bg-[var(--border)] sm:before:left-[27px]">
          {items.map((item) => {
            const logoUrl = sanityImageUrl(item.logo, { w: 96 });
            return (
              <li
                key={item._id}
                className="relative grid grid-cols-[40px_1fr] gap-4 sm:grid-cols-[56px_1fr]"
              >
                <div className="relative flex justify-center">
                  <span
                    className={`relative z-10 mt-3 inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border ${
                      item.status === "active"
                        ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                        : "border-[var(--border-strong)] bg-[var(--surface)]"
                    } sm:h-14 sm:w-14`}
                  >
                    {logoUrl ? (
                      <Image
                        src={logoUrl}
                        alt={item.project || "Logo"}
                        width={56}
                        height={56}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-base font-semibold text-[var(--accent)] sm:text-lg">
                        {(item.project || "?").slice(0, 2).toUpperCase()}
                      </span>
                    )}
                  </span>
                </div>
                <div className="card p-5">
                  <div className="mb-1 flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-semibold text-[var(--foreground)]">
                      {item.project || "Untitled project"}
                    </h3>
                    {item.status === "active" && (
                      <span className="chip">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]" />
                        Active
                      </span>
                    )}
                    {item.status === "past" && (
                      <span className="chip-muted">Past</span>
                    )}
                  </div>
                  <p className="text-sm text-[var(--muted-strong)]">
                    <span className="font-medium text-[var(--foreground)]">
                      {item.role || "Ambassador"}
                    </span>
                    {item.period && (
                      <>
                        <span className="mx-2 text-[var(--muted)]">•</span>
                        {item.period}
                      </>
                    )}
                  </p>
                  {item.description && (
                    <p className="mt-3 text-sm text-[var(--muted-strong)]">
                      {item.description}
                    </p>
                  )}
                  {item.projectLink && (
                    <a
                      href={item.projectLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-strong)]"
                    >
                      Visit project
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3.5 w-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        aria-hidden
                      >
                        <path
                          d="M7 17 17 7M9 7h8v8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
