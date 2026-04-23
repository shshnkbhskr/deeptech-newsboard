import Link from "next/link";

import { Blocks, Sparkles } from "lucide-react";

const links = [
  { href: "/", label: "Catalog" },
  { href: "/about", label: "About" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
            <Blocks className="h-4 w-4" aria-hidden="true" />
          </span>
          Technopedia
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[var(--muted)]">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-[var(--foreground)]">
              {link.label}
            </Link>
          ))}
          <span className="hidden items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs md:inline-flex">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Curated by Shashaank
          </span>
        </nav>
      </div>
    </header>
  );
}
