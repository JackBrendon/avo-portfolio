import { PortableTextRenderer } from "@/components/PortableTextRenderer";
import type { About as AboutType } from "@/lib/types";

export function About({ about }: { about: AboutType }) {
  return (
    <section
      id="about"
      className="border-b border-[var(--border)]/50 px-4 py-20 sm:px-6 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.1fr_1fr]">
          <div>
            <div className="eyebrow">/ 01 — about</div>
            <h2 className="section-h2">{about.heading || "About me"}</h2>
            <div className="mt-6 max-w-prose text-base">
              <PortableTextRenderer value={about.bio} />
            </div>

            {about.skills && about.skills.length > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-xs uppercase tracking-widest text-[var(--muted)]">
                  What I do
                </p>
                <div className="flex flex-wrap gap-2">
                  {about.skills.map((skill) => (
                    <span key={skill} className="chip-muted">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {about.highlights && about.highlights.length > 0 && (
            <div className="grid h-fit grid-cols-2 gap-3 sm:grid-cols-2">
              {about.highlights.map((item, i) => (
                <div
                  key={`${item.label}-${i}`}
                  className="card flex flex-col gap-1.5 p-5"
                >
                  <span className="text-xs uppercase tracking-widest text-[var(--muted)]">
                    {item.label}
                  </span>
                  <span className="text-lg font-semibold text-[var(--foreground)]">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
