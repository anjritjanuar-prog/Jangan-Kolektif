import Image from "next/image";
import Link from "next/link";

type ArticleCardProps = {
  slug?: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  image: string;
  featured?: boolean;
};

export function ArticleCard({
  slug,
  title,
  category,
  excerpt,
  date,
  image,
  featured = false
}: ArticleCardProps) {
  const href = slug ? `/press/${slug}` : "/press";

  return (
    <Link
      href={href}
      className={`group grid border border-ink bg-paper transition hover:-translate-y-1 hover:bg-accent hover:shadow-hard ${
        featured ? "min-h-[520px] grid-rows-[1fr_auto]" : ""
      }`}
    >
      <div className="relative min-h-64 overflow-hidden border-b border-ink bg-muted">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes={featured ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
        />
      </div>
      <div className="p-4 md:p-5">
        <div className="mb-4 flex items-center justify-between gap-4 text-xs font-black uppercase">
          <span>{category}</span>
          <span>{date}</span>
        </div>
        <h3
          className={`font-display leading-[1.02] ${
            featured ? "text-4xl md:text-5xl" : "text-2xl md:text-[1.55rem]"
          }`}
        >
          {title}
        </h3>
        <p className="mt-4 text-sm font-medium leading-relaxed text-ink/75 md:text-base">{excerpt}</p>
      </div>
    </Link>
  );
}
