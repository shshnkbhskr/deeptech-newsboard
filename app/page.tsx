import { TechGrid } from "@/components/TechGrid";
import { getAllTech } from "@/lib/content";

export default async function Home() {
  const tech = await getAllTech();

  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-12 md:py-16">
      <section className="max-w-3xl">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]">Catalog</p>
        <h1 className="mt-3 font-[var(--font-display)] text-4xl leading-tight tracking-tight md:text-5xl">
          Discover technologies worth understanding.
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--muted)] md:text-lg">
          Technopedia is a curated map of software technologies: what they are, where they fit,
          and where to learn more.
        </p>
      </section>

      <section className="mt-10 md:mt-12">
        <TechGrid tech={tech} />
      </section>
    </main>
  );
}
