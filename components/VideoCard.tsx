import Image from "next/image";

type VideoCardProps = {
  title: string;
  category: string;
  image: string;
  featured?: boolean;
};

export function VideoCard({ title, category, image, featured = false }: VideoCardProps) {
  return (
    <article
      className={`group border border-ink bg-ink text-paper transition hover:bg-accent hover:text-ink ${
        featured ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden border-b border-current bg-muted ${
          featured ? "aspect-video lg:aspect-[16/10]" : "aspect-video"
        }`}
      >
        <Image
          src={image}
          alt=""
          fill
          className="object-cover opacity-90 transition duration-500 group-hover:scale-105"
          sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
        />
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-full border border-current bg-paper/90 text-2xl text-ink transition group-hover:scale-110">
            ▶
          </span>
        </div>
      </div>
      <div className="p-4">
        <p className="mb-2 text-xs font-black uppercase tracking-[0.14em]">{category}</p>
        <h3 className={`font-display leading-[1.02] ${featured ? "text-4xl md:text-5xl" : "text-xl md:text-2xl"}`}>
          {title}
        </h3>
      </div>
    </article>
  );
}
