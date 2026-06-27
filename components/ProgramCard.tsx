import Image from "next/image";

type ProgramCardProps = {
  slug?: string;
  title: string;
  category: string;
  date: string;
  location: string;
  time?: string;
  status: string;
  image: string;
  posterImage?: string;
};

export function ProgramCard({
  slug,
  title,
  category,
  date,
  location,
  time,
  status,
  image,
  posterImage
}: ProgramCardProps) {
  const href = slug ? `/programming/${slug}` : "#";
  const isPoster = Boolean(posterImage);
  const imageSrc = posterImage || image;

  return (
    <article className="group border border-ink bg-paper transition hover:bg-ink hover:text-paper">
      <a href={href} className="block">
        <div className="relative aspect-[4/5] overflow-hidden border-b border-ink bg-paper">
          <Image
            src={imageSrc}
            alt=""
            fill
            className={`transition duration-500 group-hover:scale-105 ${
              isPoster ? "object-contain p-3" : "object-cover"
            }`}
            sizes="(min-width: 1024px) 33vw, 100vw"
          />
        </div>
      </a>
      <div className="grid gap-5 p-4">
        <div>
          <p className="mb-2 inline-block bg-accent px-2 py-1 text-xs font-black uppercase text-ink">
            {category}
          </p>
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.14em] text-current/70">
            {status}
          </p>
          <a href={href} className="block transition hover:text-current/70">
            <h3 className="font-display text-2xl leading-[1.02] md:text-[1.7rem]">{title}</h3>
          </a>
        </div>
        <div className="grid grid-cols-2 border-t-[0.5px] border-current pt-3 text-sm font-black uppercase">
          <span>{location}</span>
          <span className="text-right">{date}</span>
        </div>
        {time ? (
          <p className="text-xs font-black uppercase tracking-[0.14em] text-current/70">
            {time}
          </p>
        ) : null}
        <a
          href={href}
          className="border-[0.5px] border-current px-3 py-2 text-center text-xs font-black uppercase transition group-hover:bg-paper group-hover:text-ink"
        >
          View details
        </a>
      </div>
    </article>
  );
}
