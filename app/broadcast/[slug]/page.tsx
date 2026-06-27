import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  getBroadcastVideoBySlug,
  getRelatedBroadcastVideos,
  videos
} from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type BroadcastVideoPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function PlayButton() {
  return (
    <span className="grid h-20 w-20 place-items-center rounded-full border border-current bg-paper text-sm font-black uppercase text-ink md:h-24 md:w-24">
      Play
    </span>
  );
}

export function generateStaticParams() {
  return videos.map((video) => ({
    slug: video.slug
  }));
}

export async function generateMetadata({ params }: BroadcastVideoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const video = getBroadcastVideoBySlug(slug);

  if (!video) {
    return {
      title: "Video Not Found | JANGAN"
    };
  }

  return {
    title: `${video.title} | JANGAN Broadcast`,
    description: video.description
  };
}

export default async function BroadcastVideoPage({ params }: BroadcastVideoPageProps) {
  const { slug } = await params;
  const video = getBroadcastVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const relatedVideos = getRelatedBroadcastVideos(video.slug);

  return (
    <>
      <Header />
      <main>
        <article>
          <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
            <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.72fr]">
              <div>
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                  Broadcast / {video.category}
                </p>
                <h1 className="max-w-6xl font-display text-4xl leading-[0.98] md:text-5xl lg:text-6xl">
                  {video.title}
                </h1>
              </div>
              <div className="grid content-end gap-5">
                <p className="text-lg font-medium leading-relaxed md:text-xl">
                  {video.description}
                </p>
                <div className="grid grid-cols-2 border border-ink text-xs font-medium uppercase tracking-[0.1em]">
                  <div className="border-r-[0.5px] border-ink p-3">{video.duration}</div>
                  <div className="p-3 text-right">{video.date}</div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-[1500px] px-4 pb-8 md:px-6 md:pb-12">
            <div className="group relative aspect-video overflow-hidden border border-ink bg-ink text-paper">
              <Image
                src={video.image}
                alt=""
                fill
                priority
                className="object-cover opacity-80 transition duration-500 group-hover:scale-105"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
              <div className="absolute inset-0 grid place-items-center">
                <PlayButton />
              </div>
              <p className="absolute bottom-4 left-4 text-xs font-black uppercase tracking-[0.18em]">
                YouTube Embed Placeholder
              </p>
            </div>
          </section>

          <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.32fr_0.68fr]">
            <aside className="border-t border-ink pt-3">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Video Notes
              </p>
              <div className="mt-5 grid gap-3 text-sm font-medium uppercase tracking-[0.1em]">
                <p className="border-b-[0.5px] border-ink pb-3">{video.category}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{video.duration}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{video.date}</p>
              </div>
            </aside>

            <div className="max-w-3xl">
              <p className="mb-7 text-lg font-normal leading-relaxed text-ink/85 md:text-xl">
                {video.description}
              </p>
              <p className="mb-7 text-lg font-normal leading-relaxed text-ink/85 md:text-xl">
                This page is prepared for a YouTube embed or self-hosted player.
                When the final video URL is ready, the placeholder can be
                replaced without changing the page structure.
              </p>
            </div>
          </section>
        </article>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Related
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                More Broadcast
              </h2>
            </div>
            <Link
              href="/broadcast"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              Back to Broadcast
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedVideos.map((item) => (
              <Link
                key={item.slug}
                href={`/broadcast/${item.slug}`}
                className="group border border-ink bg-paper transition hover:bg-ink hover:text-paper"
              >
                <div className="relative aspect-video overflow-hidden border-b border-current bg-muted">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <div className="p-4">
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em]">
                    {item.category} / {item.duration}
                  </p>
                  <h3 className="font-display text-2xl leading-[1.04]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
