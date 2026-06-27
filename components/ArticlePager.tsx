import Link from "next/link";

type PagerItem = {
  title: string;
  href: string;
};

type ArticlePagerProps = {
  previous?: PagerItem;
  next?: PagerItem;
};

export function ArticlePager({ previous, next }: ArticlePagerProps) {
  if (!previous && !next) {
    return null;
  }

  return (
    <div className="mx-auto grid max-w-[1500px] gap-3 px-4 py-8 md:grid-cols-2 md:px-6 md:py-10">
      {previous ? (
        <Link href={previous.href} className="group border border-ink p-4 transition hover:bg-accent">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
            Previous
          </p>
          <h2 className="font-display text-2xl leading-[1.04] md:text-3xl">
            {previous.title}
          </h2>
        </Link>
      ) : (
        <div className="hidden md:block" />
      )}
      {next ? (
        <Link href={next.href} className="group border border-ink p-4 text-left transition hover:bg-accent md:text-right">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
            Next
          </p>
          <h2 className="font-display text-2xl leading-[1.04] md:text-3xl">
            {next.title}
          </h2>
        </Link>
      ) : null}
    </div>
  );
}
