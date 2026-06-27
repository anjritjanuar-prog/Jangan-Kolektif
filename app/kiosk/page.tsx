import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kiosk | JANGAN",
  description:
    "Zines, posters, tees, records, and small-run objects from the JANGAN Kiosk."
};

const shopNotes = [
  "Small-run objects",
  "Local pickup by request",
  "Shipping quoted after order",
  "Drops announced via newsletter"
];

export default function KioskPage() {
  const [featuredProduct, ...productList] = products;

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Kiosk
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Zines, prints, tees, records, and small-run objects.
              </h1>
            </div>
            <div className="grid content-between gap-8">
              <p className="text-xl font-bold leading-relaxed md:text-2xl">
                The JANGAN Kiosk collects printed matter, field objects, merch,
                and physical releases connected to the platform.
              </p>
              <div className="grid grid-cols-2 gap-2">
                {["Zine", "Poster", "T-shirt", "Record"].map((item) => (
                  <a
                    key={item}
                    href="#catalog"
                    className="border border-ink p-3 text-center text-xs font-black uppercase transition hover:bg-accent"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="grid border border-ink bg-paper md:grid-cols-[1fr_0.9fr]">
            <Link href={`/kiosk/${featuredProduct.slug}`} className="relative min-h-96 overflow-hidden border-b border-ink bg-muted md:border-b-0 md:border-r">
              <Image
                src={featuredProduct.image}
                alt=""
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
              <p className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-ink">
                {featuredProduct.status}
              </p>
            </Link>
            <div className="flex min-h-96 flex-col justify-between p-5 md:p-6">
              <div>
                <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                  Featured / {featuredProduct.category}
                </p>
                <h2 className="font-display text-4xl leading-[1.02] md:text-5xl">
                  {featuredProduct.title}
                </h2>
                <p className="mt-5 font-display text-5xl leading-none md:text-7xl">
                  {featuredProduct.price}
                </p>
              </div>
              <Link
                href={`/kiosk/${featuredProduct.slug}`}
                className="mt-6 border-[0.5px] border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
              >
                View item
              </Link>
            </div>
          </article>

          <aside className="border border-ink p-5">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Kiosk Notes
            </p>
            <div className="grid gap-3">
              {shopNotes.map((note, index) => (
                <div
                  key={note}
                  className="flex justify-between gap-4 border-b-[0.5px] border-ink pb-3 text-sm font-black uppercase"
                >
                  <span>{note}</span>
                  <span>0{index + 1}</span>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section id="catalog" className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 border-t border-ink pt-3">
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Catalog
            </p>
            <h2 className="font-display text-3xl leading-none md:text-5xl">
              Available Items
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {productList.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Wholesale / Collab
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Stock JANGAN objects or propose a small-run drop.
              </h2>
            </div>
            <a
              href={mailtoHref("Kiosk Collaboration")}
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
