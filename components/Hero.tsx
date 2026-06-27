import { heroFeatures } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";

const quickLinks = [
  { label: "Press", href: "/press" },
  { label: "Radio", href: "/radio" },
  { label: "Broadcast", href: "/broadcast" },
  { label: "Kiosk", href: "/kiosk" },
  { label: "Programs", href: "/programming" }
];

const latestLinks = ["/radio", "/broadcast", "/kiosk", "/press/music", "/press/culture"];
const mainPressHref = "/press/inside-the-new-rooms-where-bandungs-independent-sound-keeps-moving";
const coverPressHref = "/press/poster-walls-zine-tables-and-the-soft-power-of-scene-memory";

function MetaLine({ author, date }: { author: string; date?: string }) {
  return (
    <p className="mt-3 text-[11px] font-bold leading-relaxed text-ink/70">
      By {author}
      {date ? <span className="block font-normal">{date}</span> : null}
    </p>
  );
}

export function Hero() {
  const [reviewStory, programStory] = heroFeatures.left;

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-5 md:px-6 md:py-8">
      <div className="mb-3 grid gap-2 border-y border-ink py-2 md:grid-cols-[1fr_auto] md:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-xs font-black uppercase tracking-[0.18em]">JANGAN Front Page</p>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/60">
            Independent music and creative culture
          </p>
        </div>
        <div className="flex flex-wrap gap-1">
          {quickLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="border-[0.5px] border-ink px-2 py-1 text-[10px] font-black uppercase transition hover:bg-accent"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <article className="group lg:col-span-8">
          <Link href={mainPressHref} className="relative block aspect-[16/9] min-h-72 overflow-hidden border border-ink bg-ink md:min-h-[440px]">
            <Image
              src={heroFeatures.main.image}
              alt=""
              fill
              priority
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 66vw, 100vw"
            />
          </Link>
          <div className="border-b border-ink py-4 md:py-5">
            <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-ink/65">
                {heroFeatures.main.category}
              </p>
              <p className="text-right text-[11px] font-black uppercase tracking-[0.16em] text-ink/65">
                Music / Community / Small rooms
              </p>
            </div>
            <Link href={mainPressHref} className="block transition hover:text-ink/60">
              <h1 className="max-w-4xl font-display text-3xl leading-[1.03] md:text-4xl lg:text-5xl">
                {heroFeatures.main.title}
              </h1>
            </Link>
            <MetaLine author={heroFeatures.main.author} date={heroFeatures.main.date} />
          </div>
        </article>

        <aside className="grid gap-4 lg:col-span-4 lg:grid-rows-[auto_1fr]">
          <div className="grid content-between border border-ink bg-accent p-4">
            <div>
              <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em]">
                Platform Signal
              </p>
              <h2 className="font-display text-3xl leading-none md:text-4xl">
                Music, programs, radio, objects, moving image.
              </h2>
            </div>
            <p className="mt-8 max-w-sm text-sm font-bold leading-relaxed">
              JANGAN documents scenes from the ground up and keeps the channel open for new notes.
            </p>
          </div>

          <div className="grid border border-ink bg-paper lg:min-h-0 lg:grid-rows-[auto_1fr]">
            <div className="border-b border-ink p-3">
              <h2 className="text-sm font-black tracking-[0.04em]">Latest Signals</h2>
            </div>
            <div className="grid lg:h-full">
              {heroFeatures.latest.slice(0, 5).map((item, index) => (
                <a
                  key={item.title}
                  href={latestLinks[index]}
                  className="group grid grid-cols-[42px_1fr] border-b-[0.5px] border-ink last:border-b-0 transition hover:bg-ink hover:text-paper lg:min-h-[72px]"
                >
                  <span className="grid place-items-center border-r-[0.5px] border-current text-xs font-black">
                    0{index + 1}
                  </span>
                  <span className="grid content-center p-3">
                    <span className="block text-[10px] font-black uppercase tracking-[0.14em] text-current/60">
                      {item.author}
                    </span>
                    <span className="mt-1 block font-display text-lg leading-[1.05]">
                      {item.title}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </aside>

        <article className="group grid border border-ink bg-paper transition hover:bg-accent sm:grid-cols-[150px_1fr] lg:col-span-4">
          <Link href="/press/ulasan-rilisan" className="relative min-h-48 overflow-hidden border-b border-ink bg-muted sm:border-b-0 sm:border-r">
            <Image
              src={reviewStory.image}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </Link>
          <div className="p-4">
            <p className="mb-2 text-[11px] font-black uppercase tracking-[0.12em]">
              {reviewStory.category}
            </p>
            <Link href="/press/ulasan-rilisan" className="block transition hover:text-ink/60">
              <h2 className="font-display text-xl leading-[1.05] md:text-2xl">
                {reviewStory.title}
              </h2>
            </Link>
            <MetaLine author={reviewStory.author} date={reviewStory.date} />
          </div>
        </article>

        <article className="group grid border border-ink bg-paper transition hover:bg-accent sm:grid-cols-[150px_1fr] lg:col-span-4">
          <Link href="/programming/thirstday-hout-22" className="relative min-h-48 overflow-hidden border-b border-ink bg-paper sm:border-b-0 sm:border-r">
            <Image
              src={programStory.image}
              alt=""
              fill
              className="object-contain p-3 transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </Link>
          <div className="p-4">
            <p className="mb-2 text-[11px] font-black uppercase tracking-[0.12em]">
              {programStory.category}
            </p>
            <Link href="/programming/thirstday-hout-22" className="block transition hover:text-ink/60">
              <h2 className="font-display text-xl leading-[1.05] md:text-2xl">
                {programStory.title}
              </h2>
            </Link>
            <MetaLine author={programStory.author} date={programStory.date} />
          </div>
        </article>

        <article className="group grid border border-ink bg-paper transition hover:bg-ink hover:text-paper sm:grid-cols-[1fr_150px] lg:col-span-4">
          <div className="p-4">
            <p className="mb-2 text-[11px] font-black uppercase tracking-[0.12em]">
              {heroFeatures.cover.category}
            </p>
            <Link href={coverPressHref} className="block transition hover:text-current/60">
              <h2 className="font-display text-xl leading-[1.05] md:text-2xl">
                {heroFeatures.cover.title}
              </h2>
            </Link>
            <MetaLine author={heroFeatures.cover.author} date={heroFeatures.cover.date} />
          </div>
          <Link href={coverPressHref} className="relative min-h-48 overflow-hidden border-t border-current bg-muted sm:border-l sm:border-t-0">
            <Image
              src={heroFeatures.cover.image}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </Link>
        </article>
      </div>
    </section>
  );
}
