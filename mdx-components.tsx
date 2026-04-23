import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  a: (props) => (
    <a
      {...props}
      className="font-medium text-[var(--color-accent)] underline decoration-[var(--color-accent)]/50 underline-offset-4 transition hover:decoration-[var(--color-accent)]"
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
