import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contacts", label: "Contacts" },
];

export function Nav({ name }: { name?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)]/40 bg-[color:var(--background)]/70 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--background)]/55">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="#top" className="flex items-center gap-2.5">
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-[var(--border-strong)] bg-[var(--surface)]">
            <Image
              src="/avo-mascot.png"
              alt="AVO"
              width={20}
              height={28}
              className="h-6 w-auto object-contain"
            />
          </span>
          <span className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
            {name || "AVO"}
          </span>
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3 py-2 text-sm text-[var(--muted-strong)] transition-colors hover:text-[var(--foreground)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contacts" className="btn-primary !py-2 !px-4 text-sm">
          Get in touch
        </a>
      </nav>
    </header>
  );
}
