import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { mailtoHref, siteConfig, whatsappHref } from "@/lib/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | JANGAN",
  description:
    "Contact JANGAN by email, WhatsApp, or Instagram for submissions, programming, kiosk orders, and broadcast ideas."
};

const contactRoutes = [
  {
    label: "Email",
    value: siteConfig.contact.email,
    href: mailtoHref(),
    note: "Submissions, partnerships, editorial leads, programming proposals.",
    response: "Best for complete notes and links."
  },
  {
    label: "WhatsApp",
    value: siteConfig.contact.whatsappDisplay,
    href: whatsappHref(),
    note: "Quick coordination, kiosk orders, program follow-up, urgent room notes.",
    response: "Best for short direct contact."
  },
  {
    label: "Instagram",
    value: "@jangan.platform",
    href: siteConfig.social.instagram,
    note: "Daily updates, drops, program posters, broadcast clips, and loose signals.",
    response: "Best for social updates."
  }
];

const submissionNotes = [
  "Send links, not heavy attachments",
  "Include artist/project name",
  "Add context, date, and location",
  "Keep the first message short"
];

export default function ContactPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="grid gap-8 border-t border-ink pt-4 lg:grid-cols-[1fr_0.75fr]">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-ink/65">
                Contact
              </p>
              <h1 className="max-w-5xl font-display text-4xl leading-[0.98] md:text-6xl">
                Send the note to the right channel.
              </h1>
            </div>
            <div className="grid content-end gap-5">
              <p className="text-xl font-bold leading-relaxed md:text-2xl">
                For releases, programs, kiosk objects, broadcast ideas, and
                community projects. No form, just direct contact.
              </p>
              <div className="grid grid-cols-3 border border-ink text-center">
                {contactRoutes.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="border-r-[0.5px] border-ink p-3 text-[11px] font-black uppercase transition last:border-r-0 hover:bg-accent"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-6 md:py-12">
          <div className="border-y border-ink">
            {contactRoutes.map((route, index) => (
              <a
                key={route.label}
                href={route.href}
                className="group grid gap-4 border-b-[0.5px] border-ink py-5 transition last:border-b-0 hover:bg-accent md:grid-cols-[88px_0.8fr_1fr_0.55fr] md:items-center md:px-3"
              >
                <p className="font-display text-4xl leading-none">
                  0{index + 1}
                </p>
                <div>
                  <p className="mb-2 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
                    {route.label}
                  </p>
                  <h2 className="font-display text-3xl leading-none md:text-4xl">
                    {route.value}
                  </h2>
                </div>
                <p className="max-w-2xl text-base font-bold leading-relaxed text-ink/75">
                  {route.note}
                </p>
                <p className="text-xs font-black uppercase tracking-[0.14em] text-ink/60 md:text-right">
                  {route.response}
                </p>
              </a>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-8 md:px-6 md:py-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid content-between bg-accent p-5 md:p-7">
            <div>
              <p className="mb-3 text-xs font-black uppercase tracking-[0.18em]">
                Submission Guide
              </p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">
                Make it easy for the desk to understand the signal.
              </h2>
            </div>
            <a
              href={mailtoHref()}
              className="mt-8 w-fit border border-ink px-4 py-3 text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
            >
              Email JANGAN
            </a>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {submissionNotes.map((note, index) => (
              <div
                key={note}
                className="grid min-h-40 content-between border border-ink p-4 transition hover:bg-ink hover:text-paper"
              >
                <p className="text-xs font-black uppercase tracking-[0.18em] text-current/60">
                  0{index + 1}
                </p>
                <p className="font-display text-2xl leading-[1.05] md:text-3xl">
                  {note}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
