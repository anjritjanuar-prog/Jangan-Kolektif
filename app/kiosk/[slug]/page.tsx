import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCard } from "@/components/ProductCard";
import { getProductBySlug, getRelatedProducts, products } from "@/lib/content";
import { mailtoHref, whatsappHref } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type ProductPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug
  }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found | JANGAN"
    };
  }

  return {
    title: `${product.title} | JANGAN Kiosk`,
    description: product.description
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.slug);
  const galleryItems = [product, ...relatedProducts].slice(0, 4);

  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-[1500px] gap-5 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="grid gap-3">
            <div className="relative aspect-square overflow-hidden border border-ink bg-paper">
              <Image
                src={product.image}
                alt=""
                fill
                priority
                className="object-contain p-4"
                sizes="(min-width: 1024px) 54vw, 100vw"
              />
              <p className="absolute left-3 top-3 bg-accent px-2 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-ink">
                {product.status}
              </p>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {galleryItems.map((item) => (
                <div key={item.slug} className="relative aspect-square overflow-hidden border border-ink bg-paper">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-contain p-2"
                    sizes="160px"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="grid content-start border-y border-ink py-4 lg:sticky lg:top-36 lg:self-start lg:border-y-0 lg:border-l lg:py-0 lg:pl-6">
            <div>
              <p className="mb-4 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Kiosk / {product.category}
              </p>
              <h1 className="font-display text-5xl leading-[0.95] md:text-6xl">
                {product.title}
              </h1>
              <div className="mt-6 grid grid-cols-[1fr_auto] items-end gap-4 border-y border-ink py-4">
                <p className="font-display text-5xl leading-none md:text-7xl">
                  {product.price}
                </p>
                <p className="mb-2 bg-accent px-2 py-1 text-[11px] font-black uppercase tracking-[0.12em]">
                  {product.stockNote}
                </p>
              </div>
              <p className="mt-6 max-w-2xl text-lg font-medium leading-relaxed text-ink/75 md:text-xl">
                {product.description}
              </p>
            </div>

            <div className="mt-8 grid gap-3">
              <a
                href={whatsappHref(`Halo JANGAN, saya mau order ${product.title}`)}
                className="border border-ink bg-ink px-4 py-4 text-center text-xs font-black uppercase tracking-[0.14em] text-paper transition hover:bg-accent hover:text-ink"
              >
                Order via WhatsApp
              </a>
              <a
                href={mailtoHref(`Order ${product.title}`)}
                className="border-[0.5px] border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
              >
                Ask by Email
              </a>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Options
              </p>
              <div className="flex flex-wrap gap-2">
                {product.options.map((option) => (
                  <span key={option} className="border-[0.5px] border-ink px-3 py-2 text-xs font-medium uppercase tracking-[0.12em]">
                    {option}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.32fr_0.68fr]">
          <aside className="border-t border-ink pt-3">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Product Notes
            </p>
            <div className="mt-5 grid gap-3 text-sm font-medium uppercase tracking-[0.1em]">
              <p className="border-b-[0.5px] border-ink pb-3">{product.category}</p>
              <p className="border-b-[0.5px] border-ink pb-3">{product.status}</p>
              <p className="border-b-[0.5px] border-ink pb-3">{product.stockNote}</p>
            </div>
          </aside>

          <div className="grid gap-3 md:grid-cols-2">
            {product.details.map((detail, index) => (
              <div
                key={detail}
                className="grid min-h-32 content-between border border-ink p-4 transition hover:bg-accent"
              >
                <p className="text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                  0{index + 1}
                </p>
                <p className="font-display text-2xl leading-[1.05]">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 grid gap-3 border-t border-ink pt-3 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Related
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                More Kiosk
              </h2>
            </div>
            <Link
              href="/kiosk"
              className="border border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-accent"
            >
              Back to Kiosk
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.slug} {...item} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
