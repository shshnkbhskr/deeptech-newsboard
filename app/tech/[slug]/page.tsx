import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { compileMDX } from "next-mdx-remote/rsc";

import { getAllTechSlugs, getTechBySlug } from "@/lib/content";

export async function generateStaticParams() {
  const slugs = await getAllTechSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tech = await getTechBySlug(slug);

  if (!tech) {
    return { title: "Not found | Technopedia" };
  }

  return {
    title: `${tech.name} | Technopedia`,
    description: tech.tagline,
  };
}

export default async function TechDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tech = await getTechBySlug(slug);

  if (!tech) {
    notFound();
  }

  const { content } = await compileMDX({
    source: tech.content,
    options: { parseFrontmatter: false },
  });

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 md:py-16">
      <Link href="/" className="text-sm text-[var(--muted)] underline underline-offset-4">
        Back to catalog
      </Link>

      <header className="mt-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted)]">
          {tech.category}
        </p>
        <h1 className="mt-3 font-[var(--font-display)] text-4xl tracking-tight md:text-5xl">
          {tech.name}
        </h1>
        <p className="mt-4 text-lg leading-7 text-[var(--muted)]">{tech.tagline}</p>
      </header>

      <section className="prose prose-zinc mt-10 max-w-none prose-headings:font-[var(--font-display)] prose-a:text-[var(--color-accent)]">
        {content}
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Notable applications</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--muted)]">
            {tech.applications.map((app) => (
              <li key={app.url}>
                <a href={app.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  {app.name}
                </a>
              </li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Learn more</h2>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-[var(--muted)]">
            <li>
              <a
                href={tech.links.official}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Official site
              </a>
            </li>
            <li>
              <a
                href={tech.links.docs}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Documentation
              </a>
            </li>
            <li>
              <a
                href={tech.links.intro}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4"
              >
                Intro resource
              </a>
            </li>
          </ul>
        </article>
      </section>
    </main>
  );
}
