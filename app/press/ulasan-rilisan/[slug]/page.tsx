import { ArticlePager } from "@/components/ArticlePager";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ShareLinks } from "@/components/ShareLinks";
import { getAuthorByName } from "@/lib/content";
import {
  getAdjacentReleaseReviews,
  getReadingTime,
  getRelatedReleaseReviews,
  getReleaseReviewBySlug,
  releaseReviews
} from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ReleaseReviewPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return releaseReviews.map((review) => ({
    slug: review.slug
  }));
}

export async function generateMetadata({ params }: ReleaseReviewPageProps): Promise<Metadata> {
  const { slug } = await params;
  const review = getReleaseReviewBySlug(slug);

  if (!review) {
    return {
      title: "Ulasan Not Found | JANGAN"
    };
  }

  return {
    title: `${review.artist} - ${review.title} | JANGAN Ulasan Rilisan`,
    description: review.excerpt
  };
}

export default async function ReleaseReviewPage({ params }: ReleaseReviewPageProps) {
  const { slug } = await params;
  const review = getReleaseReviewBySlug(slug);

  if (!review) {
    notFound();
  }

  const relatedReviews = getRelatedReleaseReviews(review.slug);
  const adjacentReviews = getAdjacentReleaseReviews(review.slug);
  const readingTime = getReadingTime(review.body);
  const reviewUrl = absoluteUrl(`/press/ulasan-rilisan/${review.slug}`);
  const author = getAuthorByName(review.author);
  const [leadParagraph, ...restParagraphs] = review.body;

  return (
    <>
      <Header />
      <main>
        <article>
          <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="relative aspect-square overflow-hidden border border-ink bg-muted">
              <Image
                src={review.image}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 42vw, 100vw"
              />
            </div>

            <div className="grid content-between border-y border-ink py-4 lg:border-y-0 lg:border-l lg:py-0 lg:pl-6">
              <div>
                <Breadcrumbs
                  items={[
                    { label: "Press", href: "/press" },
                    { label: "Ulasan Rilisan", href: "/press/ulasan-rilisan" },
                    { label: review.type }
                  ]}
                />
                <h1 className="mt-5 font-display text-5xl leading-[0.92] md:text-6xl lg:text-7xl">
                  {review.title}
                </h1>
                <p className="mt-4 font-display text-3xl leading-none text-ink/60 md:text-4xl">
                  {review.artist}
                </p>
                <p className="mt-6 max-w-3xl text-xl font-medium leading-relaxed md:text-2xl">
                  {review.excerpt}
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 border border-ink text-xs font-medium uppercase tracking-[0.1em] md:grid-cols-4">
                <div className="border-r-[0.5px] border-ink p-3">
                  {review.label}
                </div>
                <div className="border-r-[0.5px] border-ink p-3">
                  {review.format}
                </div>
                <div className="border-r-[0.5px] border-ink p-3">
                  By {review.author}
                </div>
                <div className="p-3">{readingTime} min read</div>
              </div>
            </div>
          </section>

          <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[320px_1fr]">
            <aside className="border-t border-ink pt-3 lg:sticky lg:top-36 lg:self-start">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Release Info
              </p>
              <div className="mt-5 grid gap-3 text-sm font-medium uppercase tracking-[0.1em]">
                <p className="border-b-[0.5px] border-ink pb-3">{review.artist}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{review.type}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{review.format}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{review.label}</p>
                <p className="border-b-[0.5px] border-ink pb-3">{review.date}</p>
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
                <ShareLinks title={`${review.artist} - ${review.title}`} url={reviewUrl} />
              </div>
            </aside>

            <div className="max-w-4xl">
              <p className="mb-8 max-w-3xl text-xl font-normal leading-relaxed text-ink md:text-2xl">
                {leadParagraph}
              </p>
              <blockquote className="my-9 border-y border-ink py-5 font-display text-2xl leading-[1.08] md:text-4xl">
                A release note for texture, context, and the room where the record starts to make sense.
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
            adjacentReviews.previous
              ? {
                  title: `${adjacentReviews.previous.artist} - ${adjacentReviews.previous.title}`,
                  href: `/press/ulasan-rilisan/${adjacentReviews.previous.slug}`
                }
              : undefined
          }
          next={
            adjacentReviews.next
              ? {
                  title: `${adjacentReviews.next.artist} - ${adjacentReviews.next.title}`,
                  href: `/press/ulasan-rilisan/${adjacentReviews.next.slug}`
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
                More Ulasan
              </h2>
            </div>
            <Link
              href="/press/ulasan-rilisan"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              All Ulasan
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedReviews.map((item) => (
              <Link
                key={item.slug}
                href={`/press/ulasan-rilisan/${item.slug}`}
                className="group border border-ink bg-paper transition hover:bg-accent"
              >
                <div className="relative aspect-square overflow-hidden border-b border-ink bg-muted">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
                <div className="p-4">
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.14em]">
                    {item.type} / {item.artist}
                  </p>
                  <h3 className="font-display text-2xl leading-[1.04]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-ink/70">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
