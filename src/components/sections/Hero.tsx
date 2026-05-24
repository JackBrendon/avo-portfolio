import { AvoMascot } from "@/components/AvoMascot";
import type { SiteSettings } from "@/lib/types";

export function Hero({ settings }: { settings: SiteSettings }) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-[var(--border)]/50"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero-glow" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-20 sm:px-6 md:grid-cols-[1.15fr_1fr] md:py-28 lg:py-32">
        <div>
          <div className="eyebrow mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]" />
            Web3 ambassador portfolio
          </div>
          <h1 className="text-balance text-[clamp(2.4rem,5vw,4rem)] font-bold leading-[1.05] tracking-tight text-[var(--foreground)]">
            {settings.name || "Your name"}
            <span className="block text-[var(--accent)]">
              {settings.tagline || "Web3 ambassador."}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-[var(--muted-strong)] sm:text-lg">
            {settings.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {settings.primaryCtaLabel && settings.primaryCtaHref && (
              <a href={settings.primaryCtaHref} className="btn-primary">
                {settings.primaryCtaLabel}
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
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
              </a>
            )}
            {settings.secondaryCtaLabel && settings.secondaryCtaHref && (
              <a href={settings.secondaryCtaHref} className="btn-ghost">
                {settings.secondaryCtaLabel}
              </a>
            )}
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-xs uppercase tracking-widest text-[var(--muted)]">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" /> Open
              to collabs
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{" "}
              Always on chain
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{" "}
              Powered by AVO
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-center md:justify-end">
          <AvoMascot size={340} priority />
        </div>
      </div>
    </section>
  );
}
