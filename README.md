# Technopedia

Technopedia is an editorial-style catalog of software technologies. It ships a curated home grid, MDX-powered technology detail pages, and an about page.

## Stack

- Next.js App Router + TypeScript
- Tailwind CSS + Typography plugin
- `@next/mdx`, `gray-matter`, `next-mdx-remote`

## Content

Entries are stored in `content/tech/*.mdx`, one file per technology.

Each file uses frontmatter with:

- `slug`, `name`, `category`, `tagline`
- `applications` (name + URL)
- `links` (`official`, `docs`, `intro`)

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
