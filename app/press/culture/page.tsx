import { ArticleCard } from "@/components/ArticleCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { getPressArticlesByCategory } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Culture Press | JANGAN",
  description:
    "Cultural notes from JANGAN covering archives, printed matter, community rituals, fashion traces, and everyday objects."
};

export default function PressCulturePage() {
  const cultureItems = getPressArticlesByCategory("Culture");

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Press / Culture
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Cultural notes, archives, and scene memory.
              </h1>
            </div>
            <p className="text-xl font-bold leading-relaxed md:text-2xl">
              Stories around printed matter, visual culture, community rituals,
              informal archives, food tables, fashion traces, and everyday
              objects that hold independent culture together.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cultureItems.map((item) => (
              <ArticleCard key={item.title} {...item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
