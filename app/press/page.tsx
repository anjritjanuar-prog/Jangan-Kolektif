import { ArticleCard } from "@/components/ArticleCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ReleaseReviews } from "@/components/ReleaseReviews";
import {
  featuredArticle,
  getPressArticlesByCategory,
  pressArticles,
  releaseReviews
} from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Press | JANGAN",
  description:
    "Music and culture notes from JANGAN, documenting independent scenes, releases, archives, and community movement."
};

export default function PressPage() {
  const pressItems = pressArticles;
  const musicItems = getPressArticlesByCategory("Music");
  const cultureItems = getPressArticlesByCategory("Culture");
  const categoryHref = (category: string) => `/press/${category.toLowerCase()}`;

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Press
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Music and culture notes from the ground up.
              </h1>
            </div>
            <div className="grid content-between gap-8">
              <p className="text-xl font-bold leading-relaxed md:text-2xl">
                JANGAN Press documents independent music scenes, cultural
                objects, local archives, venues, posters, releases, and the
                people keeping creative communities moving.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {["Music", "Culture"].map((category) => (
                  <a
                    key={category}
                    href={`/press/${category.toLowerCase()}`}
                    className="border border-ink p-3 text-center text-xs font-black uppercase transition hover:bg-accent"
                  >
                    {category}
                  </a>
                ))}
                <Link
                  href="/press/ulasan-rilisan"
                  className="col-span-2 border border-ink p-3 text-center text-xs font-black uppercase transition hover:bg-accent"
                >
                  Ulasan Rilisan
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[1.25fr_0.75fr]">
          <Link
            href={`/press/${featuredArticle.slug}`}
            className="group grid border border-ink bg-paper transition hover:-translate-y-1 hover:bg-accent hover:shadow-hard md:grid-cols-[1fr_0.9fr]"
          >
            <div className="relative min-h-80 overflow-hidden border-b border-ink bg-muted md:border-b-0 md:border-r">
              <Image
                src={featuredArticle.image}
                alt=""
                fill
                priority
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(min-width: 1024px) 54vw, 100vw"
              />
            </div>
            <div className="flex min-h-80 flex-col justify-between p-5 md:p-6">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                  Lead Story / {featuredArticle.category}
                </p>
                <h2 className="font-display text-4xl leading-[1.02] md:text-5xl">
                  {featuredArticle.title}
                </h2>
                <p className="mt-4 text-base font-bold leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>
              <p className="mt-6 border-t-[0.5px] border-ink pt-3 text-xs font-black uppercase tracking-[0.14em]">
                {featuredArticle.date}
              </p>
            </div>
          </Link>

          <aside className="border border-ink p-5">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Desk Notes
            </p>
            <div className="grid gap-4">
              {pressItems.slice(1).map((item, index) => (
                <a
                  key={item.title}
                  href={`/press/${item.slug}`}
                  className="group border-b-[0.5px] border-ink pb-4 transition hover:text-ink/60"
                >
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em]">
                    0{index + 1} / {item.category}
                  </p>
                  <h3 className="font-display text-2xl leading-[1.04]">
                    {item.title}
                  </h3>
                </a>
              ))}
            </div>
          </aside>
        </section>

        <div>
          <ReleaseReviews reviews={releaseReviews} />
          <div className="mx-auto -mt-8 max-w-[1500px] px-4 pb-8 md:px-6">
            <Link
              href="/press/ulasan-rilisan"
              className="inline-block border border-ink px-4 py-3 text-xs font-black uppercase transition hover:bg-accent"
            >
              View all Ulasan Rilisan
            </Link>
          </div>
        </div>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Category
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Music
              </h2>
            </div>
            <Link
              href="/press/music"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              View Music Page
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {musicItems.map((item) => (
              <ArticleCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Category
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Culture
              </h2>
            </div>
            <Link
              href="/press/culture"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              View Culture Page
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cultureItems.map((item) => (
              <ArticleCard key={item.title} {...item} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Submissions
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Send releases, scene notes, posters, archives, and cultural tips.
              </h2>
            </div>
            <a
              href={mailtoHref("Press Submission")}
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
