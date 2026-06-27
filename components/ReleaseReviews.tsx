import { SectionTitle } from "@/components/SectionTitle";
import Image from "next/image";
import Link from "next/link";

type ReleaseReview = {
  slug: string;
  title: string;
  artist: string;
  type: string;
  author: string;
  excerpt: string;
  date: string;
  image: string;
};

type ReleaseReviewsProps = {
  reviews: ReleaseReview[];
};

export function ReleaseReviews({ reviews }: ReleaseReviewsProps) {
  const [featuredReview, ...reviewList] = reviews;

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
      <SectionTitle eyebrow="Review" title="Ulasan Rilisan" />
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="group grid border border-ink bg-paper transition hover:bg-accent md:grid-cols-[0.9fr_1.1fr]">
          <Link href={`/press/ulasan-rilisan/${featuredReview.slug}`} className="relative min-h-72 overflow-hidden border-b border-ink bg-muted md:border-b-0 md:border-r">
            <Image
              src={featuredReview.image}
              alt=""
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
          </Link>
          <div className="flex min-h-72 flex-col justify-between p-5 md:p-6">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.14em]">
                {featuredReview.type} / {featuredReview.artist}
              </p>
              <Link href={`/press/ulasan-rilisan/${featuredReview.slug}`} className="block transition hover:text-ink/60">
                <h3 className="font-display text-4xl leading-[1.02] md:text-5xl">
                  {featuredReview.title}
                </h3>
              </Link>
              <p className="mt-4 max-w-xl text-base font-bold leading-relaxed">
                {featuredReview.excerpt}
              </p>
            </div>
            <p className="mt-6 border-t-[0.5px] border-ink pt-3 text-xs font-black uppercase tracking-[0.14em]">
              By {featuredReview.author} / {featuredReview.date}
            </p>
          </div>
        </article>

        <div className="grid gap-3">
          {reviewList.map((review) => (
            <Link
              key={`${review.artist}-${review.title}`}
              href={`/press/ulasan-rilisan/${review.slug}`}
              className="grid grid-cols-[96px_1fr] gap-3 border border-ink bg-paper p-3 transition hover:bg-ink hover:text-paper sm:grid-cols-[128px_1fr]"
            >
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={review.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="128px"
                />
              </div>
              <div>
                <p className="text-[11px] font-black uppercase tracking-[0.14em]">
                  {review.type}
                </p>
                <h3 className="mt-1 font-display text-xl leading-[1.05] md:text-2xl">
                  {review.title}
                </h3>
                <p className="mt-1 text-sm font-bold">{review.artist}</p>
                <p className="mt-2 hidden text-sm font-bold leading-snug text-current/75 sm:block">
                  {review.excerpt}
                </p>
                <p className="mt-3 text-[11px] font-black uppercase tracking-[0.14em] text-current/70">
                  By {review.author} / {review.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
