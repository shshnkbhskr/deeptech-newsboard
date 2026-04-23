import fs from "node:fs/promises";
import path from "node:path";

import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "tech");

type TechApplication = {
  name: string;
  use: string;
  url: string;
};

type TechLinks = {
  official: string;
  docs: string;
  intro: string;
};

export type TechFrontmatter = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  logo?: string;
  applications: TechApplication[];
  links: TechLinks;
};

export type TechEntry = TechFrontmatter & {
  content: string;
};

async function getTechFilePaths() {
  const entries = await fs.readdir(CONTENT_DIR, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".mdx"))
    .map((entry) => path.join(CONTENT_DIR, entry.name));
}

function parseTechMdx(raw: string): TechEntry {
  const parsed = matter(raw);
  const data = parsed.data as TechFrontmatter;

  if (!data.slug || !data.name || !data.category || !data.tagline || !data.links) {
    throw new Error("Invalid technology frontmatter.");
  }

  return {
    ...data,
    content: parsed.content,
  };
}

export async function getAllTech(): Promise<TechFrontmatter[]> {
  const filePaths = await getTechFilePaths();
  const tech = await Promise.all(
    filePaths.map(async (filePath) => {
      const raw = await fs.readFile(filePath, "utf8");
      const parsed = parseTechMdx(raw);

      return {
        slug: parsed.slug,
        name: parsed.name,
        category: parsed.category,
        tagline: parsed.tagline,
        logo: parsed.logo,
        applications: parsed.applications,
        links: parsed.links,
      };
    }),
  );

  return tech.sort((a, b) => a.name.localeCompare(b.name));
}

export async function getTechBySlug(slug: string): Promise<TechEntry | null> {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);
    const raw = await fs.readFile(filePath, "utf8");
    return parseTechMdx(raw);
  } catch {
    return null;
  }
}

export async function getAllTechSlugs(): Promise<string[]> {
  const tech = await getAllTech();
  return tech.map((item) => item.slug);
}
