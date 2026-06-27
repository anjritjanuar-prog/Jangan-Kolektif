import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ReleaseReviews } from "@/components/ReleaseReviews";
import { releaseReviews } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ulasan Rilisan | JANGAN",
  description:
    "Album, single, EP, tape, and small-run release reviews from JANGAN."
};

export default function PressReleaseReviewsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Press / Ulasan Rilisan
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Ulasan rilisan dari katalog independen.
              </h1>
            </div>
            <p className="text-xl font-bold leading-relaxed md:text-2xl">
              Album, single, EP, tape, and small-run releases reviewed through
              the lens of scene context, listening habits, and cultural
              movement.
            </p>
          </div>
        </section>

        <ReleaseReviews reviews={releaseReviews} />
      </main>
      <Footer />
    </>
  );
}
