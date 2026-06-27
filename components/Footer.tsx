import { navLinks } from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import Image from "next/image";

const socials = [
  { label: "Instagram", href: siteConfig.social.instagram },
  { label: "YouTube", href: siteConfig.social.youtube },
  { label: "Spotify", href: siteConfig.social.spotify },
  { label: "TikTok", href: siteConfig.social.tiktok }
];
const legalLinks = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Submissions", href: "/submissions" },
  { label: "Press Kit", href: "/submissions#press-kit" }
];
const communityLinks = [
  { label: "Programs", href: "/programming" },
  { label: "Radio", href: "/radio" },
  { label: "Broadcast", href: "/broadcast" },
  { label: "Kiosk", href: "/kiosk" }
];

export function Footer() {
  return (
    <footer className="border-t border-ink bg-ink text-paper">
      <div className="mx-auto max-w-[1500px] px-4 py-4 md:px-6">
        <a
          href="#"
          className="flex items-center justify-between border-b-[0.5px] border-paper/70 pb-4 text-xs font-black uppercase tracking-[0.18em] transition hover:text-accent"
        >
          <span>Back to top</span>
          <span>JANGAN / Home</span>
        </a>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-8 px-4 py-8 md:grid-cols-[1.2fr_0.8fr_0.8fr_0.8fr] md:px-6 md:py-10">
        <div className="md:pr-8">
          <div className="relative h-24 w-full max-w-md overflow-hidden">
            <Image
              src="/brand/jangan-logo.png"
              alt="JANGAN"
              fill
              className="object-contain object-left"
              sizes="420px"
            />
          </div>
          <p className="mt-5 max-w-xl text-xl font-bold leading-relaxed">
            Independent music and creative culture from the ground up.
          </p>
          <p className="mt-4 max-w-lg text-sm font-bold leading-relaxed text-paper/65">
            Field notes, radio signals, programs, broadcasts, releases, and
            printed matter from scenes that keep moving.
          </p>
        </div>

        <div>
          <h3 className="mb-4 border-b-[0.5px] border-paper/70 pb-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
            Explore
          </h3>
          <div className="grid gap-2 text-sm font-black uppercase">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 border-b-[0.5px] border-paper/70 pb-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
            Community
          </h3>
          <div className="grid gap-2 text-sm font-black uppercase">
            {communityLinks.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ))}
          </div>
          <h3 className="mb-4 mt-8 border-b-[0.5px] border-paper/70 pb-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
            Legal
          </h3>
          <div className="grid gap-2 text-sm font-black uppercase">
            {legalLinks.map((item) => (
              <a key={item.label} href={item.href} className="hover:text-accent">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 border-b-[0.5px] border-paper/70 pb-2 text-xs font-black uppercase tracking-[0.18em] text-accent">
            Follow Us
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="border-[0.5px] border-paper/70 px-3 py-2 text-center text-xs font-black uppercase transition hover:border-accent hover:text-accent"
              >
                {social.label}
              </a>
            ))}
          </div>
          <div className="mt-8">
            <h3 className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-accent">
              Get the Signal
            </h3>
            <form className="grid gap-2">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="EMAIL ADDRESS"
                className="h-11 border-[0.5px] border-paper/70 bg-ink px-3 text-xs font-black uppercase text-paper outline-none placeholder:text-paper/45 focus:border-accent"
              />
              <button className="h-11 bg-paper px-3 text-xs font-black uppercase text-ink transition hover:bg-accent">
                Subscribe
              </button>
            </form>
          </div>
          <a href={mailtoHref()} className="mt-6 block text-sm font-bold hover:text-accent">
            {siteConfig.contact.email}
          </a>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-3 border-t-[0.5px] border-paper/70 px-4 py-4 text-[11px] font-black uppercase tracking-[0.14em] text-paper/65 md:grid-cols-2 md:px-6">
        <p>(c) 2026 JANGAN</p>
        <p className="md:text-right">No scene too small to document</p>
      </div>
    </footer>
  );
}
