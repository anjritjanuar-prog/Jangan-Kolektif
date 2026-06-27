import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { pressKitItems, submissionChannels } from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Submissions & Press Kit | JANGAN",
  description:
    "Send releases, programs, videos, collaborations, and press kit requests to the JANGAN editorial and programming desk."
};

function submissionHref(subject: string) {
  return mailtoHref(subject);
}

export default function SubmissionsPage() {
  return (
    <>
      <Header />
      <main>
        <section id="press-kit" className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.82fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Submissions / Press Kit
              </p>
              <h1 className="max-w-6xl font-display text-5xl leading-[0.95] md:text-7xl">
                Send the signal to JANGAN.
              </h1>
            </div>
            <div className="grid content-between gap-6">
              <p className="text-lg font-medium leading-relaxed md:text-xl">
                For releases, programs, broadcast materials, collaborations,
                and press kit requests. Keep it direct: links, context, credits,
                and contact details are enough.
              </p>
              <div className="grid grid-cols-2 border border-ink text-xs font-medium uppercase tracking-[0.12em]">
                <a
                  href={mailtoHref()}
                  className="border-r-[0.5px] border-ink p-3 transition hover:bg-accent"
                >
                  {siteConfig.contact.email}
                </a>
                <a
                  href={siteConfig.social.instagram}
                  className="p-3 text-right transition hover:bg-accent"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="mb-6 border-t border-ink pt-3">
            <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
              Submit
            </p>
            <h2 className="font-display text-3xl leading-none md:text-5xl">
              What to send
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {submissionChannels.map((channel, index) => (
              <a
                key={channel.title}
                href={submissionHref(channel.emailSubject)}
                className="group grid min-h-[420px] content-between border border-ink bg-paper p-4 transition hover:-translate-y-1 hover:bg-accent hover:shadow-hard"
              >
                <div>
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-ink/65">
                      0{index + 1}
                    </p>
                    <p className="max-w-32 text-right text-[11px] font-medium uppercase tracking-[0.14em] text-ink/65">
                      {channel.eyebrow}
                    </p>
                  </div>
                  <h3 className="font-display text-3xl leading-[1.02]">
                    {channel.title}
                  </h3>
                  <p className="mt-4 text-sm font-medium leading-relaxed text-ink/75">
                    {channel.description}
                  </p>
                </div>
                <div>
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-ink/65">
                    Include
                  </p>
                  <div className="grid gap-2">
                    {channel.accepts.map((item) => (
                      <p
                        key={item}
                        className="border-t-[0.5px] border-ink pt-2 text-xs font-medium uppercase tracking-[0.1em]"
                      >
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 border-t border-ink pt-3 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Press Kit
              </p>
              <h2 className="font-display text-3xl leading-none md:text-5xl">
                Media and partner materials.
              </h2>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {pressKitItems.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="grid min-h-40 content-between border border-ink p-4 transition hover:bg-ink hover:text-paper"
                >
                  <p className="text-[11px] font-black uppercase tracking-[0.18em] text-current/60">
                    Press Kit
                  </p>
                  <div>
                    <h3 className="font-display text-2xl leading-[1.05]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium leading-relaxed text-current/70">
                      {item.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-6 bg-accent p-5 md:grid-cols-[1fr_auto] md:p-8">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Note
              </p>
              <h2 className="max-w-4xl font-display text-4xl leading-none md:text-5xl">
                No long proposal needed. Send links, context, and the best contact.
              </h2>
            </div>
            <a
              href={mailtoHref("JANGAN Submission")}
              className="self-end border-[0.5px] border-ink px-4 py-3 text-center text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
            >
              Email JANGAN
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
