import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  slug?: string;
  title: string;
  category: string;
  price: string;
  status: string;
  image: string;
};

export function ProductCard({ slug, title, category, price, status, image }: ProductCardProps) {
  const href = slug ? `/kiosk/${slug}` : "/kiosk";

  return (
    <Link href={href} className="group grid border border-ink bg-paper transition hover:bg-accent hover:shadow-hard">
      <div className="relative aspect-square overflow-hidden border-b border-ink bg-muted">
        <Image
          src={image}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
        <p className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-ink">
          {status}
        </p>
      </div>
      <div className="grid gap-4 p-4">
        <div className="flex items-center justify-between text-xs font-black uppercase">
          <span>{category}</span>
          <span>Shop</span>
        </div>
        <h3 className="font-display text-xl leading-[1.05] md:text-2xl">{title}</h3>
        <p className="font-display text-4xl leading-none md:text-5xl">{price}</p>
        <span className="border-[0.5px] border-ink px-3 py-2 text-center text-xs font-black uppercase transition group-hover:bg-ink group-hover:text-paper">
          View item
        </span>
      </div>
    </Link>
  );
}
