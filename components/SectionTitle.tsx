type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  action?: string;
  actionHref?: string;
};

export function SectionTitle({ eyebrow, title, action, actionHref = "#" }: SectionTitleProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-t border-current pt-3 md:mb-8">
      <div>
        {eyebrow ? (
          <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] opacity-70">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-display text-3xl leading-none md:text-5xl">
          {title}
        </h2>
      </div>
      {action ? (
        <a
          href={actionHref}
          className="hidden shrink-0 border-[0.5px] border-current px-3 py-2 text-xs font-black uppercase transition hover:bg-accent hover:text-ink sm:inline-block"
        >
          {action}
        </a>
      ) : null}
    </div>
  );
}
