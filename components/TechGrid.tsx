import type { TechFrontmatter } from "@/lib/content";

import { TechCard } from "./TechCard";

export function TechGrid({ tech }: { tech: TechFrontmatter[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {tech.map((item) => (
        <TechCard key={item.slug} tech={item} />
      ))}
    </div>
  );
}
