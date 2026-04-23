export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12 md:py-16">
      <p className="text-xs font-medium uppercase tracking-[0.22em] text-[var(--muted)]">About</p>
      <h1 className="mt-3 font-[var(--font-display)] text-4xl tracking-tight md:text-5xl">
        Why this exists
      </h1>
      <div className="mt-6 space-y-4 text-base leading-7 text-[var(--muted)]">
        <p>
          Technopedia is a personal-but-public technology catalog built to make discovery calmer,
          clearer, and more intentional.
        </p>
        <p>
          Instead of endless feeds, each entry focuses on the essentials: what a technology is, how
          it is used, notable real-world applications, and the best next links.
        </p>
      </div>
    </main>
  );
}
