import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { videos } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Broadcast | JANGAN",
  description:
    "Live sessions, interviews, event recaps, and visual diaries from JANGAN Broadcast."
};

const broadcastNotes = [
  "Live Session",
  "Interview",
  "Event Recap",
  "Visual Diary"
];

const socialCtas = [
  {
    label: "Follow on TikTok",
    title: "Short cuts, room moments, and behind-the-scenes clips.",
    handle: "@jangan.platform",
    href: siteConfig.social.tiktok
  },
  {
    label: "Subscribe on YouTube",
    title: "Live sessions, interviews, recaps, and longer visual diaries.",
    handle: "JANGAN Broadcast",
    href: siteConfig.social.youtube
  }
];

function PlayButton() {
  return (
    <span className="grid h-14 w-14 place-items-center rounded-full border border-current bg-paper text-xl text-ink transition group-hover:scale-105 md:h-16 md:w-16">
      Play
    </span>
  );
}

export default function BroadcastPage() {
  const [featuredVideo, ...videoList] = videos;

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Broadcast
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Moving images from the JANGAN room.
              </h1>
            </div>
            <div className="grid content-between gap-8">
              <p className="text-lg font-medium leading-relaxed md:text-xl">
                Live sessions, interviews, event recaps, and visual diaries
                documenting independent music and culture as it happens.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {broadcastNotes.map((item) => (
                  <a
                    key={item}
                    href="#archive"
                    className="border border-ink p-3 text-center text-xs font-black uppercase transition hover:bg-accent"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[1.35fr_0.65fr]">
          <article className="group border border-ink bg-ink text-paper transition hover:bg-accent hover:text-ink">
            <Link href={`/broadcast/${featuredVideo.slug}`} className="relative block aspect-video overflow-hidden border-b border-current bg-muted">
              <Image
                src={featuredVideo.image}
                alt=""
                fill
                priority
                className="object-cover opacity-90 transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 68vw, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/65 to-transparent" />
              <div className="absolute left-5 top-5">
                <PlayButton />
              </div>
              <p className="absolute bottom-5 left-5 text-xs font-black uppercase tracking-[0.18em]">
                Featured / {featuredVideo.category}
              </p>
            </Link>
            <div className="grid gap-5 p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div>
                <Link href={`/broadcast/${featuredVideo.slug}`} className="block transition hover:text-current/70">
                  <h2 className="max-w-4xl font-display text-4xl leading-[1.02] md:text-5xl">
                    {featuredVideo.title}
                  </h2>
                </Link>
                <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-current/75">
                  A featured broadcast slot for the newest live session or
                  visual document from JANGAN.
                </p>
              </div>
              <Link
                href={`/broadcast/${featuredVideo.slug}`}
                className="self-end border-[0.5px] border-current px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-paper hover:text-ink"
              >
                Watch now
              </Link>
            </div>
          </article>

          <aside className="grid border border-ink">
            {socialCtas.map((cta, index) => (
              <a
                key={cta.label}
                href={cta.href}
                className="group grid min-h-48 content-between border-b-[0.5px] border-ink p-5 transition last:border-b-0 hover:bg-accent"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                    0{index + 1} / Social
                  </p>
                  <span className="border border-ink px-2 py-1 text-[11px] font-black uppercase">
                    {cta.handle}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl leading-[1.02] md:text-4xl">
                    {cta.label}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ink/70">
                    {cta.title}
                  </p>
                </div>
              </a>
            ))}
          </aside>
        </section>

        <section id="archive" className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 border-t border-ink pt-3">
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Archive
            </p>
            <h2 className="font-display text-3xl leading-none md:text-5xl">
              Recent Videos
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {videoList.map((video, index) => (
              <Link
                key={video.title}
                href={`/broadcast/${video.slug}`}
                className="group border border-ink bg-paper transition hover:bg-ink hover:text-paper"
              >
                <div className="relative aspect-video overflow-hidden border-b border-current bg-muted">
                  <Image
                    src={video.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full border border-current bg-paper text-xs font-black uppercase text-ink">
                      Play
                    </span>
                  </div>
                </div>
                <div className="grid gap-5 p-4">
                  <div>
                    <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-current/70">
                      0{index + 2} / {video.category}
                    </p>
                    <h3 className="font-display text-2xl leading-[1.04]">
                      {video.title}
                    </h3>
                  </div>
                  <span className="w-fit border-[0.5px] border-current px-3 py-2 text-xs font-black uppercase transition hover:bg-accent hover:text-ink">
                    Watch
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 md:grid-cols-2">
            {socialCtas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                className="grid min-h-64 content-between bg-accent p-5 transition hover:bg-ink hover:text-paper md:p-8"
              >
                <p className="text-xs font-black uppercase tracking-[0.18em]">
                  {cta.handle}
                </p>
                <div>
                  <h2 className="font-display text-4xl leading-none md:text-5xl">
                    {cta.label}
                  </h2>
                  <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-current/75">
                    {cta.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
