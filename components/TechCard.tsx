import Link from "next/link";

import type { TechFrontmatter } from "@/lib/content";

const categoryAccents: Record<string, string> = {
  "AI / ML": "#8b5cf6",
  "Graphics / 3D": "#06b6d4",
  Databases: "#f59e0b",
  "Web Frameworks": "#10b981",
  Languages: "#ef4444",
  Tooling: "#6366f1",
  Protocols: "#ec4899",
};

export function TechCard({ tech }: { tech: TechFrontmatter }) {
  const accent = categoryAccents[tech.category] ?? "#3b82f6";

  return (
    <Link
      href={`/tech/${tech.slug}`}
      className="group rounded-2xl border border-transparent bg-[var(--surface)] p-5 shadow-sm ring-1 ring-[var(--line)] transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
      style={{
        borderColor: `${accent}22`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">{tech.name}</h2>
        <span
          className="rounded-full px-2.5 py-1 text-xs font-medium"
          style={{ backgroundColor: `${accent}18`, color: accent }}
        >
          {tech.category}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{tech.tagline}</p>
    </Link>
  );
}
