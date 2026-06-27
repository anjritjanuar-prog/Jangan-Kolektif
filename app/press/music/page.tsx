import { ArticleCard } from "@/components/ArticleCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getPressArticlesByCategory } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music Press | JANGAN",
  description:
    "Music writing from JANGAN covering independent sound, small venues, releases, listening rooms, and local scenes."
};

export default function PressMusicPage() {
  const musicItems = getPressArticlesByCategory("Music");

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Press / Music
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Music writing from rooms, releases, and local scenes.
              </h1>
            </div>
            <p className="text-xl font-bold leading-relaxed md:text-2xl">
              Notes on independent sound, small venues, release culture,
              listening rooms, bands, selectors, and the people keeping music
              moving from the ground up.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {musicItems.map((item) => (
              <ArticleCard key={item.title} {...item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
