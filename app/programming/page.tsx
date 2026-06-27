import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProgramCard } from "@/components/ProgramCard";
import { programs } from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Programming | JANGAN",
  description:
    "Upcoming JANGAN programs, showcases, screenings, community dinners, and cultural events."
};

const formats = [
  {
    title: "Live Sessions",
    body: "Small-room performances, listening sessions, and artist-led showcases."
  },
  {
    title: "Screenings",
    body: "Film nights, visual diaries, micro cinema, and conversations after the credits."
  },
  {
    title: "Community Tables",
    body: "Food, zines, workshops, talks, and gatherings built around shared practice."
  }
];

const archive = [
  "THIRSTDAY HOUT #21 / Bandung / Music Showcase",
  "OPEN FRAME 04 / Jakarta / Screening",
  "GROUND NOTES TABLE / Yogyakarta / Zine Market",
  "RADIO ROOM 02 / Online / Guest Selection"
];

export default function ProgrammingPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Programming
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Rooms, screenings, signals, and community gatherings.
              </h1>
            </div>
            <div className="grid content-between gap-8">
              <p className="text-xl font-bold leading-relaxed md:text-2xl">
                JANGAN programming is a live extension of the platform:
                showcases, screenings, dinners, talks, markets, and listening
                rooms built with independent communities.
              </p>
              <p className="max-w-2xl text-base font-bold leading-relaxed text-ink/70">
                We keep the format flexible. A program can be a stage, a table,
                a screen, a broadcast, or a temporary room for people to meet
                around sound, image, food, print, and conversation.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 flex items-end justify-between gap-4 border-t border-ink pt-3">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Calendar
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Upcoming Programs
              </h2>
            </div>
            <a
              href={mailtoHref("Program Submission")}
              className="hidden border-[0.5px] border-ink px-3 py-2 text-xs font-black uppercase transition hover:bg-accent sm:inline-block"
            >
              Submit program
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {programs.map((program) => (
              <ProgramCard key={program.title} {...program} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 md:grid-cols-3">
            {formats.map((format, index) => (
              <article key={format.title} className="border border-ink bg-paper p-5">
                <p className="mb-8 text-xs font-black uppercase tracking-[0.18em] text-ink/60">
                  Format 0{index + 1}
                </p>
                <h2 className="font-display text-3xl leading-[1.02]">{format.title}</h2>
                <p className="mt-4 text-sm font-bold leading-relaxed text-ink/70">
                  {format.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Archive
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Recent rooms
              </h2>
            </div>
            <div className="grid gap-2">
              {archive.map((item) => (
                <div
                  key={item}
                  className="border-b-[0.5px] border-ink py-3 text-sm font-black uppercase tracking-[0.08em] md:text-base"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Collaborate
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Have a program, room, or idea for JANGAN?
              </h2>
            </div>
            <a
              href={mailtoHref("Program Collaboration")}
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
