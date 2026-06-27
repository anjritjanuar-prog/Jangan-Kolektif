import { ArticleCard } from "@/components/ArticleCard";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import {
  authors,
  getAuthorBySlug,
  pressArticles,
  releaseReviews
} from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type AuthorPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return authors.map((author) => ({
    slug: author.slug
  }));
}

export async function generateMetadata({ params }: AuthorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    return {
      title: "Author Not Found | JANGAN"
    };
  }

  return {
    title: `${author.name} | JANGAN Authors`,
    description: author.bio
  };
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const authorArticles = pressArticles.filter((article) => article.author === author.name);
  const authorReviews = releaseReviews.filter((review) => review.author === author.name);

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-[1500px] gap-6 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[260px_1fr]">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <div className="relative aspect-[4/5] max-w-64 overflow-hidden border border-ink bg-muted">
              <Image
                src={author.image}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="260px"
              />
            </div>
            <div className="mt-3 grid grid-cols-2 border border-ink text-center text-[11px] font-medium uppercase tracking-[0.12em]">
              <a href="#" className="border-r-[0.5px] border-ink px-2 py-2 transition hover:bg-accent">
                Instagram
              </a>
              <a href="#" className="px-2 py-2 transition hover:bg-accent">
                Archive
              </a>
            </div>
          </div>
          <div className="grid content-between border-y border-ink py-4 lg:border-y-0 lg:border-l lg:py-0 lg:pl-6">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Author / {author.role}
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.92] md:text-7xl">
                {author.name}
              </h1>
              <p className="mt-6 max-w-3xl text-xl font-normal leading-relaxed text-ink/80 md:text-2xl">
                {author.bio}
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 border border-ink text-xs font-medium uppercase tracking-[0.12em] sm:max-w-md">
              <div className="border-r-[0.5px] border-ink p-3">
                {authorArticles.length} Articles
              </div>
              <div className="p-3 text-right">
                {authorReviews.length} Reviews
              </div>
            </div>
          </div>
        </section>

        {authorArticles.length ? (
          <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
            <div className="mb-6 border-t border-ink pt-3">
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Written By
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Articles
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {authorArticles.map((article) => (
                <ArticleCard key={article.slug} {...article} />
              ))}
            </div>
          </section>
        ) : null}

        {authorReviews.length ? (
          <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
            <div className="mb-6 border-t border-ink pt-3">
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Reviewed By
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Ulasan Rilisan
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {authorReviews.map((review) => (
                <Link
                  key={review.slug}
                  href={`/press/ulasan-rilisan/${review.slug}`}
                  className="group border border-ink bg-paper transition hover:bg-accent"
                >
                  <div className="relative aspect-square overflow-hidden border-b border-ink bg-muted">
                    <Image
                      src={review.image}
                      alt=""
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(min-width: 1024px) 33vw, 100vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/65">
                      {review.type} / {review.artist}
                    </p>
                    <h3 className="font-display text-2xl leading-[1.04]">
                      {review.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-ink/70">
                      {review.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <Footer />
    </>
  );
}
