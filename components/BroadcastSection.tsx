import { SectionTitle } from "@/components/SectionTitle";
import Image from "next/image";
import Link from "next/link";

type VideoItem = {
  slug?: string;
  title: string;
  category: string;
  image: string;
  featured?: boolean;
};

type BroadcastSectionProps = {
  videos: VideoItem[];
};

function PlayMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`grid place-items-center rounded-full border border-current bg-paper/90 text-ink transition group-hover:scale-105 ${
        compact ? "h-9 w-9 text-[10px]" : "h-14 w-14 text-xs md:h-16 md:w-16"
      }`}
    >
      Play
    </span>
  );
}

export function BroadcastSection({ videos }: BroadcastSectionProps) {
  const [featuredVideo, ...videoList] = videos;

  return (
    <section className="bg-paper">
      <div className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
        <SectionTitle eyebrow="Video" title="Broadcast" action="Watch more" actionHref="/broadcast" />
        <div className="grid gap-4 lg:grid-cols-[1.45fr_0.85fr]">
          <article className="group border border-ink bg-ink text-paper transition hover:bg-accent hover:text-ink">
            <Link href={`/broadcast/${featuredVideo.slug}`} className="relative block aspect-video overflow-hidden border-b border-current bg-muted">
              <Image
                src={featuredVideo.image}
                alt=""
                fill
                className="object-cover opacity-90 transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 62vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <div className="absolute left-5 top-5">
                <PlayMark />
              </div>
              <p className="absolute bottom-5 right-5 text-xs font-black uppercase tracking-[0.18em]">
                Featured
              </p>
            </Link>
            <div className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <p className="mb-2 text-xs font-black uppercase tracking-[0.14em]">
                  {featuredVideo.category}
                </p>
                <Link href={`/broadcast/${featuredVideo.slug}`} className="block transition hover:text-current/70">
                  <h3 className="max-w-3xl font-display text-3xl leading-[1.02] md:text-5xl">
                    {featuredVideo.title}
                  </h3>
                </Link>
              </div>
              <div className="self-end border-t-[0.5px] border-current pt-3 text-sm font-bold md:w-56 md:border-l-[0.5px] md:border-t-0 md:pl-5 md:pt-0">
                Live sessions, interviews, recaps, and visual diaries from the
                JANGAN broadcast archive.
              </div>
            </div>
          </article>

          <div className="grid gap-3">
            {videoList.map((video, index) => (
              <Link
                key={video.title}
                href={`/broadcast/${video.slug}`}
                className="group grid grid-cols-[120px_1fr] border border-ink bg-paper transition hover:bg-ink hover:text-paper sm:grid-cols-[180px_1fr] lg:grid-cols-[150px_1fr]"
              >
                <div className="relative aspect-square overflow-hidden border-r border-current bg-muted sm:aspect-video lg:aspect-square">
                  <Image
                    src={video.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="180px"
                  />
                  <div className="absolute inset-0 grid place-items-center">
                    <PlayMark compact />
                  </div>
                </div>
                <div className="flex min-w-0 flex-col justify-between p-4">
                  <div>
                    <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-current/70">
                      {video.category}
                    </p>
                    <h3 className="font-display text-xl leading-[1.05] md:text-2xl">
                      {video.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-xs font-black uppercase tracking-[0.14em]">
                    0{index + 2}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
