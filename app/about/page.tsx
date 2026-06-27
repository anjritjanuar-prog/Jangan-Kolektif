import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { mailtoHref, siteConfig } from "@/lib/site";

const pillars = [
  "Music",
  "Art",
  "Film",
  "Food",
  "Fashion",
  "Lifestyle",
  "Community"
];

const principles = [
  {
    title: "Document from the ground up",
    body: "JANGAN looks at culture through people, rooms, streets, kitchens, studios, small stages, and the informal networks that keep scenes alive."
  },
  {
    title: "Independent by design",
    body: "We are interested in work that carries its own language: local, experimental, messy, generous, and not always waiting for permission."
  },
  {
    title: "Platform, not pedestal",
    body: "The goal is not only to publish, but to circulate: writing, programs, radio, broadcast, printed matter, and community gatherings."
  }
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                About JANGAN
              </p>
              <h1 className="max-w-5xl font-display text-5xl leading-[0.95] md:text-7xl">
                Independent Music & Creative Culture
              </h1>
            </div>
            <div className="grid content-between gap-8">
              <p className="text-xl font-bold leading-relaxed md:text-2xl">
                JANGAN is an independent cultural platform documenting music,
                art, film, food, fashion, lifestyle, and community from the
                ground up.
              </p>
              <p className="max-w-2xl text-base font-bold leading-relaxed text-ink/70">
                We publish stories, host programs, share radio selections,
                produce broadcasts, and build small cultural archives around the
                people and practices shaping contemporary independent culture.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-4 md:grid-cols-3">
            {principles.map((item, index) => (
              <article key={item.title} className="border border-ink bg-paper p-5">
                <p className="mb-8 text-xs font-black uppercase tracking-[0.18em] text-ink/60">
                  0{index + 1}
                </p>
                <h2 className="font-display text-3xl leading-[1.02]">{item.title}</h2>
                <p className="mt-4 text-sm font-bold leading-relaxed text-ink/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Field Index
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                What we cover
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar}
                  className="border-b-[0.5px] border-ink py-3 font-display text-2xl leading-none md:text-3xl"
                >
                  {pillar}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-ink p-5 text-paper md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-accent">
                Contact
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Send signals, releases, programs, and stories.
              </h2>
            </div>
            <a
              href={mailtoHref()}
              className="self-end border-[0.5px] border-paper px-4 py-3 text-center text-xs font-black uppercase transition hover:border-accent hover:text-accent"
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
