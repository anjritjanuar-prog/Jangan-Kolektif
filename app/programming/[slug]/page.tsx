import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getProgramBySlug, programs } from "@/lib/content";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ProgramPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return programs.map((program) => ({
    slug: program.slug
  }));
}

export async function generateMetadata({ params }: ProgramPageProps): Promise<Metadata> {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  return {
    title: program
      ? `${program.title} | JANGAN Programming`
      : "Programming | JANGAN",
    description: program?.description
  };
}

export default async function ProgramSinglePage({ params }: ProgramPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-[1500px] gap-6 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="grid gap-4 lg:sticky lg:top-36 lg:self-start">
            <div className="border-t border-ink pt-3">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Program Artwork
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Poster
              </h2>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper">
              <Image
                src={program.posterImage}
                alt=""
                fill
                priority
                className="object-contain p-2"
                sizes="(min-width: 1024px) 35vw, 100vw"
              />
            </div>
          </div>

          <div className="grid gap-8">
            <section className="border-t border-ink pt-4">
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                {program.category} / {program.status}
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-6xl">
                {program.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg font-medium leading-relaxed md:text-xl">
                {program.description}
              </p>
              <div className="mt-8 grid grid-cols-2 gap-3 border-t-[0.5px] border-ink pt-4 text-sm font-medium uppercase tracking-[0.1em] md:grid-cols-4">
                <div>
                  <p className="text-ink/55">Date</p>
                  <p>{program.date}</p>
                </div>
                <div>
                  <p className="text-ink/55">Time</p>
                  <p>{program.time}</p>
                </div>
                <div>
                  <p className="text-ink/55">Location</p>
                  <p>{program.location}</p>
                </div>
                <div>
                  <p className="text-ink/55">Entry</p>
                  <p>{program.status}</p>
                </div>
              </div>
            </section>

            <div className="mb-6 border-t border-ink pt-3">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Program Notes
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Lineup & rundown
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-ink p-5">
                <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em]">
                  Lineup
                </h3>
                <div className="grid gap-3">
                  {program.lineup.map((item) => (
                    <p
                      key={item}
                      className="border-b-[0.5px] border-ink pb-2 font-display text-2xl leading-none"
                    >
                      {item}
                    </p>
                  ))}
                </div>
              </div>
              <div className="border border-ink p-5">
                <h3 className="mb-4 text-xs font-black uppercase tracking-[0.18em]">
                  Rundown
                </h3>
                <div className="grid gap-3">
                  {program.rundown.map((item, index) => (
                    <p
                      key={item}
                      className="flex justify-between gap-4 border-b-[0.5px] border-ink pb-2 text-sm font-black uppercase"
                    >
                      <span>{item}</span>
                      <span>0{index + 1}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                RSVP
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Save your spot for {program.title}.
              </h2>
            </div>
            <a
              href={program.ticketUrl}
              className="self-end border-[0.5px] border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
            >
              Buy Ticket
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
