import { ArticleCard } from "@/components/ArticleCard";
import { ArticlePager } from "@/components/ArticlePager";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ShareLinks } from "@/components/ShareLinks";
import { getAuthorByName } from "@/lib/content";
import {
  getAdjacentPressArticles,
  getPressArticleBySlug,
  getReadingTime,
  getRelatedPressArticlesByCategory,
  pressArticles
} from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PressArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return pressArticles.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({ params }: PressArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getPressArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | JANGAN"
    };
  }

  return {
    title: `${article.title} | JANGAN Press`,
    description: article.excerpt
  };
}

export default async function PressArticlePage({ params }: PressArticlePageProps) {
  const { slug } = await params;
  const article = getPressArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = getRelatedPressArticlesByCategory(article.slug, article.category);
  const adjacentArticles = getAdjacentPressArticles(article.slug);
  const readingTime = getReadingTime(article.body);
  const articleUrl = absoluteUrl(`/press/${article.slug}`);
  const author = getAuthorByName(article.author);
  const [leadParagraph, ...restParagraphs] = article.body;

  return (
    <>
      <Header />
      <main>
        <article>
          <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
            <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.72fr]">
              <div>
                <Breadcrumbs
                  items={[
                    { label: "Press", href: "/press" },
                    { label: article.category, href: `/press/${article.category.toLowerCase()}` },
                    { label: "Article" }
                  ]}
                />
                <h1 className="mt-5 max-w-6xl font-display text-4xl leading-[0.98] md:text-5xl lg:text-6xl">
                  {article.title}
                </h1>
              </div>
              <div className="grid content-end gap-5">
                <p className="text-xl font-medium leading-relaxed md:text-2xl">
                  {article.excerpt}
                </p>
                <div className="grid grid-cols-3 border border-ink text-xs font-medium uppercase tracking-[0.1em]">
                  <div className="border-r-[0.5px] border-ink p-3">
                    By {article.author}
                  </div>
                  <div className="border-r-[0.5px] border-ink p-3 text-center">{article.date}</div>
                  <div className="p-3 text-right">{readingTime} min read</div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-[1500px] px-4 pb-8 md:px-6 md:pb-12">
            <div className="relative aspect-[4/3] overflow-hidden border border-ink bg-muted md:aspect-[16/9]">
              <Image
                src={article.image}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </section>

          <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[320px_1fr]">
            <aside className="border-t border-ink pt-3 lg:sticky lg:top-36 lg:self-start">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Article Notes
              </p>
              <div className="mt-5 grid gap-3 text-sm font-medium uppercase tracking-[0.1em]">
                <p className="border-b-[0.5px] border-ink pb-3">{article.category}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{article.date}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{readingTime} min read</p>
              </div>
              {author ? (
                <Link href={`/authors/${author.slug}`} className="mt-8 grid grid-cols-[72px_1fr] gap-3 border border-ink p-3 transition hover:bg-accent">
                  <div className="relative aspect-square overflow-hidden bg-muted">
                    <Image src={author.image} alt="" fill className="object-cover" sizes="72px" />
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                      Author
                    </p>
                    <h2 className="font-display text-2xl leading-none">
                      {author.name}
                    </h2>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-ink/70">
                      {author.role}
                    </p>
                  </div>
                </Link>
              ) : null}
              <div className="mt-4">
                <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                  Share
                </p>
                <ShareLinks title={article.title} url={articleUrl} />
              </div>
            </aside>

            <div className="max-w-4xl">
              <p className="mb-8 max-w-3xl text-xl font-normal leading-relaxed text-ink md:text-2xl">
                {leadParagraph}
              </p>
              <blockquote className="my-9 border-y border-ink py-5 font-display text-2xl leading-[1.08] md:text-4xl">
                Culture before it becomes polished: rooms, posters, arrivals, first songs, and the people who keep showing up.
              </blockquote>
              {restParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mb-7 max-w-3xl text-lg font-normal leading-relaxed text-ink/85 md:text-xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        </article>

        <ArticlePager
          previous={
            adjacentArticles.previous
              ? {
                  title: adjacentArticles.previous.title,
                  href: `/press/${adjacentArticles.previous.slug}`
                }
              : undefined
          }
          next={
            adjacentArticles.next
              ? {
                  title: adjacentArticles.next.title,
                  href: `/press/${adjacentArticles.next.slug}`
                }
              : undefined
          }
        />

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Related
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                More {article.category}
              </h2>
            </div>
            <Link
              href="/press"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              Back to Press
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedArticles.map((item) => (
              <ArticleCard key={item.slug} {...item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
