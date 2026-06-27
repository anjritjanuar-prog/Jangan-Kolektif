import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { radioEpisodes, radioItems } from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Radio | JANGAN",
  description:
    "JANGAN Radio mixtapes, live transmissions, guest selections, monthly picks, and independent listening notes."
};

const radioNotes = [
  "No fixed genre",
  "Local discoveries",
  "Guest selectors",
  "Monthly transmission"
];

const liveQueue = [
  "Kitchen Radio - Bandung After Dark",
  "Field Tape - Wet Market Morning",
  "Guest Selection - Dita Prananda"
];

const liveSchedule = [
  { time: "Now", title: "Off-Grid Morning Signal" },
  { time: "13:00", title: "Guest Selection" },
  { time: "19:00", title: "After-Room Listening" }
];

const meterBars = [36, 68, 48, 82, 54, 96, 42, 74, 58, 88, 46, 70];

export default function RadioPage() {
  const [latestEpisode, ...episodeList] = radioEpisodes;

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 border-t border-ink pt-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid min-h-[520px] content-between bg-ink p-5 text-paper md:p-7">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <p className="bg-accent px-3 py-2 font-display text-3xl italic leading-none text-ink md:text-5xl">
                  Radio
                </p>
                <p className="max-w-56 text-right text-[11px] font-black uppercase tracking-[0.18em] text-paper/70">
                  Mixtapes / Monthly picks / Guest selections
                </p>
              </div>
              <div>
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-accent">
                  JANGAN Radio
                </p>
                <h1 className="max-w-5xl font-display text-5xl leading-[0.92] md:text-7xl">
                  A listening room for scenes still moving off-grid.
                </h1>
                <p className="mt-5 max-w-2xl text-lg font-bold leading-relaxed text-paper/75">
                  Independent sounds, field recordings, archive cuts, and
                  selections from friends of JANGAN.
                </p>
              </div>
            </div>

            <aside className="grid gap-4">
              <div className="border border-ink p-5">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                  Radio Format
                </p>
                <div className="grid gap-2">
                  {radioNotes.map((note, index) => (
                    <div
                      key={note}
                      className="grid grid-cols-[44px_1fr] border-b-[0.5px] border-ink pb-2 text-sm font-black uppercase last:border-b-0"
                    >
                      <span>0{index + 1}</span>
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-3 border border-ink text-center">
                {radioItems.map((item) => (
                  <a
                    key={item}
                    href="#archive"
                    className="border-r-[0.5px] border-ink p-3 text-xs font-black uppercase transition last:border-r-0 hover:bg-accent"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid border border-ink bg-ink text-paper lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid content-between gap-10 border-b border-paper p-5 md:p-7 lg:border-b-0 lg:border-r">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-accent" />
                  </span>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-accent">
                    On Air Now
                  </p>
                </div>
                <p className="text-right text-xs font-black uppercase tracking-[0.16em] text-paper/60">
                  Live Radio
                  <span className="block">JNGN-01</span>
                </p>
              </div>

              <div>
                <h2 className="max-w-4xl font-display text-5xl leading-[0.92] md:text-7xl">
                  Off-Grid Morning Signal
                </h2>
                <p className="mt-5 max-w-xl text-lg font-bold leading-relaxed text-paper/75">
                  A live airing block for current selections, guest notes, and
                  loose field recordings from the JANGAN room.
                </p>
              </div>

              <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
                <div>
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-paper/60">
                    Signal Level
                  </p>
                  <div className="flex h-20 items-end gap-1 border-[0.5px] border-paper p-2">
                    {meterBars.map((height, index) => (
                      <span
                        key={`${height}-${index}`}
                        className="w-full bg-accent"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
                <a
                  href={siteConfig.social.spotify}
                  className="border border-paper px-5 py-4 text-center text-xs font-black uppercase tracking-[0.14em] transition hover:bg-paper hover:text-ink"
                >
                  Listen Live
                </a>
              </div>
            </div>

            <aside className="grid">
              <div className="border-b border-paper p-5 md:p-6">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-accent">
                  Now Playing Queue
                </p>
                <div className="grid gap-3">
                  {liveQueue.map((track, index) => (
                    <div
                      key={track}
                      className="grid grid-cols-[52px_1fr] border-b-[0.5px] border-paper/50 pb-3 last:border-b-0"
                    >
                      <span className="font-display text-3xl leading-none text-accent">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="font-display text-2xl leading-[1.02]">
                        {track}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 md:p-6">
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-paper/60">
                  Airing Schedule
                </p>
                <div className="grid gap-2">
                  {liveSchedule.map((item) => (
                    <div
                      key={item.title}
                      className="grid grid-cols-[72px_1fr] border-[0.5px] border-paper"
                    >
                      <span className="border-r-[0.5px] border-paper px-3 py-2 text-xs font-black uppercase text-accent">
                        {item.time}
                      </span>
                      <span className="px-3 py-2 text-xs font-black uppercase">
                        {item.title}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.88fr_1.12fr]">
          <article className="grid border border-ink bg-paper">
            <div className="relative aspect-square overflow-hidden border-b border-ink bg-muted">
              <Image
                src={latestEpisode.image}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
              <div className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] font-black uppercase tracking-[0.14em]">
                Current Transmission
              </div>
            </div>
            <div className="grid gap-4 p-5">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                {latestEpisode.category} / {latestEpisode.duration}
              </p>
              <h2 className="font-display text-4xl leading-[1.02] md:text-5xl">
                {latestEpisode.title}
              </h2>
              <p className="text-base font-bold leading-relaxed text-ink/70">
                Hosted by {latestEpisode.host}. New regional sounds, soft
                distortion, kitchen radio, late-night transit.
              </p>
            </div>
          </article>

          <div className="grid border border-ink bg-ink text-paper">
            <div className="border-b border-paper p-5 md:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
                    Track Board
                  </p>
                  <h2 className="font-display text-4xl leading-none md:text-6xl">
                    Signal 06
                  </h2>
                </div>
                <p className="text-right text-xs font-black uppercase tracking-[0.16em] text-paper/60">
                  42 min
                  <span className="block">June 2026</span>
                </p>
              </div>
            </div>
            <div>
              {latestEpisode.tracks.map((track, index) => (
                <div
                  key={track}
                  className="grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b-[0.5px] border-paper/60 px-5 py-4 last:border-b-0 md:px-6"
                >
                  <span className="font-display text-3xl leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl leading-[1.02]">
                    {track}
                  </span>
                  <span className="hidden text-[11px] font-black uppercase tracking-[0.14em] text-paper/60 sm:block">
                    Audio note
                  </span>
                </div>
              ))}
            </div>
            <div className="grid gap-3 p-5 md:grid-cols-[1fr_auto] md:p-6">
              <div className="h-4 border-[0.5px] border-paper">
                <div className="h-full w-2/3 bg-accent" />
              </div>
              <a
                href={siteConfig.social.spotify}
                className="border-[0.5px] border-paper px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-paper hover:text-ink"
              >
                Player Placeholder
              </a>
            </div>
          </div>
        </section>

        <section id="archive" className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Archive
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Transmission Log
              </h2>
            </div>
            <a
              href={mailtoHref("Radio Selection Submission")}
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              Submit Selection
            </a>
          </div>
          <div className="grid gap-4 lg:grid-cols-2">
            {episodeList.map((episode, index) => (
              <article
                key={episode.title}
                className="group grid border border-ink bg-paper transition hover:bg-accent md:grid-cols-[180px_1fr]"
              >
                <div className="relative aspect-square overflow-hidden border-b border-ink bg-muted md:border-b-0 md:border-r">
                  <Image
                    src={episode.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="180px"
                  />
                </div>
                <div className="grid content-between gap-5 p-4">
                  <div>
                    <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em] text-ink/65">
                      0{index + 2} / {episode.category} / {episode.duration}
                    </p>
                    <h3 className="font-display text-3xl leading-[1.02]">
                      {episode.title}
                    </h3>
                    <p className="mt-2 text-sm font-bold text-ink/70">
                      Hosted by {episode.host} / {episode.date}
                    </p>
                  </div>
                  <div className="grid gap-1">
                    {episode.tracks.slice(0, 2).map((track) => (
                      <p
                        key={track}
                        className="border-t-[0.5px] border-ink pt-1 text-xs font-bold"
                      >
                        {track}
                      </p>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Send Music
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Submit tracks, guest selections, and audio notes.
              </h2>
            </div>
            <a
              href={mailtoHref("Radio Submission")}
              className="self-end border-[0.5px] border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
