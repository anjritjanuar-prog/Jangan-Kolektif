import { FeaturedPress } from "@/components/FeaturedPress";
import { BroadcastSection } from "@/components/BroadcastSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { NewsletterBlock } from "@/components/NewsletterBlock";
import { ProductCard } from "@/components/ProductCard";
import { ProgramCard } from "@/components/ProgramCard";
import { SectionTitle } from "@/components/SectionTitle";
import {
  pressArticles,
  products,
  programs,
  radioItems,
  radioTracks,
  videos
} from "@/lib/content";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JANGAN | Independent Music & Creative Culture",
  description:
    "Independent music, press, programming, radio, broadcast, kiosk objects, and cultural notes from the JANGAN platform."
};

export default function Home() {
  const pressItems = pressArticles;

  return (
    <>
      <Header />
      <main>
        <Hero />

        <FeaturedPress items={pressItems} />

        <section className="bg-paper text-ink">
          <div className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
            <SectionTitle eyebrow="Calendar" title="Programming" action="All programs" actionHref="/programming" />
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {programs.slice(0, 4).map((program) => (
                <ProgramCard key={program.title} {...program} />
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
          <div className="mb-5 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Audio
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                JANGAN Radio
              </h2>
            </div>
            <a
              href="/radio"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              Open Radio
            </a>
          </div>
          <div className="grid gap-4 lg:grid-cols-[0.72fr_1.28fr]">
            <div className="grid content-between bg-accent p-5">
              <div>
                <p className="mb-4 text-xs font-black uppercase tracking-[0.18em]">
                  Transmission Preview
                </p>
                <h3 className="font-display text-4xl leading-none md:text-6xl">
                  Signal 06
                </h3>
                <p className="mt-4 text-base font-bold leading-relaxed">
                  New regional sounds, soft distortion, kitchen radio,
                  late-night transit.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 border border-ink text-center">
                {radioItems.map((item) => (
                  <a
                    key={item}
                    href="/radio"
                    className="border-r-[0.5px] border-ink p-3 text-[10px] font-black uppercase last:border-r-0 hover:bg-paper"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
            <div className="border border-ink bg-ink text-paper">
              {radioTracks.map((track, index) => (
                <a
                  href="/radio"
                  key={track}
                  className="grid grid-cols-[58px_1fr_auto] items-center gap-4 border-b-[0.5px] border-paper/60 px-4 py-4 transition last:border-b-0 hover:bg-paper hover:text-ink md:px-5"
                >
                  <span className="font-display text-3xl leading-none text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl leading-[1.02] md:text-3xl">
                    {track}
                  </span>
                  <span className="hidden text-[11px] font-black uppercase tracking-[0.14em] text-current/60 sm:block">
                    Listen
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <BroadcastSection videos={videos} />

        <section className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
          <div className="grid gap-6 border-t border-ink pt-3 md:grid-cols-[0.8fr_1.2fr] md:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Shop
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Kiosk
              </h2>
            </div>
            <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-xl text-base font-bold leading-relaxed text-ink/70">
                Zines, prints, tees, records, and small-run objects from the
                JANGAN table.
              </p>
              <Link
                href="/kiosk"
                className="border-[0.5px] border-ink px-3 py-2 text-center text-xs font-black uppercase transition hover:bg-accent"
              >
                Visit kiosk
              </Link>
            </div>
          </div>
          <div className="my-5 grid grid-cols-3 border border-ink text-center text-xs font-black uppercase md:w-fit md:grid-cols-3">
            <div className="border-r-[0.5px] border-ink px-3 py-2">New</div>
            <div className="border-r-[0.5px] border-ink px-3 py-2">Limited</div>
            <div className="px-3 py-2">Preorder</div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </section>

        <NewsletterBlock />
      </main>
      <Footer />
    </>
  );
}
