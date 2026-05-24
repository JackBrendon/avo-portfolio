import Image from "next/image";

import { SocialIcon, platformLabel } from "@/components/SocialIcon";
import type { Social } from "@/lib/types";

export function Footer({
  name,
  socials,
}: {
  name?: string;
  socials: Social[];
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-t border-[var(--border)] pt-8 md:flex-row">
        <div className="flex items-center gap-3 text-sm text-[var(--muted)]">
          <Image
            src="/avo-mascot.png"
            alt="AVO"
            width={20}
            height={28}
            className="h-7 w-auto object-contain opacity-90"
          />
          <span>
            © {year} {name || "AVO"}. Made with AVO.
          </span>
        </div>
        {socials.length > 0 && (
          <ul className="flex items-center gap-2">
            {socials.map((s) => (
              <li key={s._id}>
                <a
                  href={s.url || "#"}
                  target={s.platform === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={platformLabel(s.platform)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--muted-strong)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <SocialIcon platform={s.platform} className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
