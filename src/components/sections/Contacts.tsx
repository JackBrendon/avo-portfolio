import { AvoMascot } from "@/components/AvoMascot";
import { SocialIcon, platformLabel } from "@/components/SocialIcon";
import type { Social } from "@/lib/types";

export function Contacts({ socials }: { socials: Social[] }) {
  return (
    <section
      id="contacts"
      className="relative overflow-hidden border-b border-[var(--border)]/50 px-4 py-20 sm:px-6 md:py-28"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-hero-glow opacity-80" />

      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_1fr]">
        <div>
          <div className="eyebrow">/ 05 — contacts</div>
          <h2 className="section-h2">Let&apos;s build something together.</h2>
          <p className="mt-4 max-w-md text-base text-[var(--muted-strong)]">
            Got an interesting project, partnership idea, or just want to say
            hi to AVO? My DMs are open.
          </p>

          {socials.length > 0 && (
            <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {socials.map((s) => (
                <li key={s._id}>
                  <a
                    href={s.url || "#"}
                    target={s.platform === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--background-elevated)] text-[var(--accent)]">
                        <SocialIcon platform={s.platform} />
                      </span>
                      <span className="flex flex-col">
                        <span className="text-xs uppercase tracking-widest text-[var(--muted)]">
                          {platformLabel(s.platform)}
                        </span>
                        <span className="text-sm font-medium text-[var(--foreground)]">
                          {s.label || s.url}
                        </span>
                      </span>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      aria-hidden
                    >
                      <path
                        d="M7 17 17 7M9 7h8v8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <div className="relative card flex w-full max-w-md flex-col items-center gap-4 p-8 text-center">
            <AvoMascot size={180} />
            <p className="text-balance text-sm text-[var(--muted-strong)]">
              AVO is waiting for your message.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {socials.find((s) => s.platform === "email")?.url && (
                <a
                  href={socials.find((s) => s.platform === "email")!.url}
                  className="btn-primary"
                >
                  Send email
                </a>
              )}
              {socials.find((s) => s.platform === "telegram")?.url && (
                <a
                  href={socials.find((s) => s.platform === "telegram")!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  Telegram
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
