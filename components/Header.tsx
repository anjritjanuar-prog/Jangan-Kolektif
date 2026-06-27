"use client";

import {
  navLinks,
  pressArticles,
  products,
  programs,
  releaseReviews,
  videos
} from "@/lib/content";
import { mailtoHref, siteConfig } from "@/lib/site";
import { Menu, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const pressMenuLinks = [
  { label: "Press Home", href: "/press" },
  { label: "Music", href: "/press/music" },
  { label: "Culture", href: "/press/culture" },
  { label: "Ulasan Rilisan", href: "/press/ulasan-rilisan" }
];

const searchItems = [
  {
    title: "Submissions & Press Kit",
    category: "Submissions",
    section: "Submissions",
    href: "/submissions",
    excerpt: "Send releases, programs, videos, collaborations, and press kit requests."
  },
  ...pressArticles.map((item) => ({
    title: item.title,
    category: `Press / ${item.category}`,
    section: "Press",
    href: `/press/${item.slug}`,
    excerpt: item.excerpt
  })),
  ...releaseReviews.map((item) => ({
    title: `${item.artist} - ${item.title}`,
    category: "Ulasan Rilisan",
    section: "Ulasan",
    href: `/press/ulasan-rilisan/${item.slug}`,
    excerpt: item.excerpt
  })),
  ...programs.map((item) => ({
    title: item.title,
    category: item.category,
    section: "Programming",
    href: `/programming/${item.slug}`,
    excerpt: `${item.location} / ${item.date}`
  })),
  ...products.map((item) => ({
    title: item.title,
    category: `Kiosk / ${item.category}`,
    section: "Kiosk",
    href: `/kiosk/${item.slug}`,
    excerpt: `${item.price} / ${item.status}`
  })),
  ...videos.map((item) => ({
    title: item.title,
    category: `Broadcast / ${item.category}`,
    section: "Broadcast",
    href: `/broadcast/${item.slug}`,
    excerpt: item.description
  }))
];

const searchSections = ["Submissions", "Press", "Ulasan", "Programming", "Kiosk", "Broadcast"];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? searchItems
        .filter((item) =>
          [item.title, item.category, item.excerpt].join(" ").toLowerCase().includes(normalizedQuery)
        )
        .slice(0, 12)
    : searchItems.slice(0, 10);
  const groupedSearchResults = searchSections
    .map((section) => ({
      section,
      items: searchResults.filter((item) => item.section === section)
    }))
    .filter((group) => group.items.length > 0);

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper/95 backdrop-blur">
      <div className="mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 md:grid-cols-[1fr_auto_1fr] md:px-6 md:py-4">
        <div className="hidden text-[11px] font-black uppercase tracking-[0.16em] md:block">
          Independent Culture
        </div>

        <a href="#" className="relative block h-10 w-36 overflow-hidden justify-self-start md:h-16 md:w-64 md:justify-self-center">
          <Image
            src="/brand/jangan-logo.png"
            alt="JANGAN"
            fill
            priority
            className="object-contain object-center"
            sizes="(min-width: 768px) 256px, 176px"
          />
        </a>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen(true)}
            className="grid h-9 w-9 place-items-center transition hover:bg-accent md:h-10 md:w-10"
          >
            <Search className="h-5 w-5 md:h-[22px] md:w-[22px]" strokeWidth={2} />
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="jangan-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid h-9 w-9 place-items-center transition hover:bg-ink hover:text-paper md:h-10 md:w-10"
          >
            {menuOpen ? (
              <X className="h-7 w-7" strokeWidth={2} />
            ) : (
              <Menu className="h-7 w-7" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {searchOpen ? (
        <div className="fixed inset-0 z-[80] bg-paper/60 px-4 py-4 text-ink backdrop-blur-md md:py-8">
          <div className="mx-auto grid max-h-[calc(100vh-2rem)] max-w-4xl grid-rows-[auto_auto_1fr] border border-ink bg-paper shadow-hard md:max-h-[calc(100vh-4rem)]">
            <div className="flex items-center justify-between gap-4 border-b border-ink px-3 py-3 md:px-4">
              <p className="text-xs font-black uppercase tracking-[0.18em]">
                Search JANGAN
              </p>
              <button
                type="button"
                aria-label="Close search"
                onClick={closeSearch}
                className="grid h-9 w-9 place-items-center transition hover:bg-ink hover:text-paper"
              >
                <X className="h-6 w-6" strokeWidth={2} />
              </button>
            </div>

            <div className="p-3 md:p-4">
              <label className="sr-only" htmlFor="site-search">
                Search JANGAN
              </label>
              <div className="flex items-center border border-ink">
                <Search className="ml-3 h-5 w-5 shrink-0" strokeWidth={2} />
                <input
                  id="site-search"
                  autoFocus
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search press, programs, kiosk, broadcast..."
                  className="h-12 w-full bg-paper px-3 text-base font-medium outline-none placeholder:text-ink/35 md:h-14"
                />
              </div>
            </div>

            <div className="overflow-y-auto border-t border-ink">
              {groupedSearchResults.length ? (
                groupedSearchResults.map((group) => (
                  <div key={group.section} className="border-b border-ink last:border-b-0">
                    <div className="bg-accent px-3 py-2 md:px-4">
                      <p className="text-[11px] font-black uppercase tracking-[0.18em]">
                        {group.section}
                      </p>
                    </div>
                    {group.items.map((item, index) => (
                      <Link
                        key={`${item.href}-${item.title}`}
                        href={item.href}
                        onClick={closeSearch}
                        className="grid gap-3 border-t-[0.5px] border-ink px-3 py-3 transition hover:bg-ink hover:text-paper sm:grid-cols-[52px_1fr] md:px-4"
                      >
                        <span className="text-xs font-medium uppercase tracking-[0.14em] text-current/55">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span>
                          <span className="mb-1 block text-[11px] font-medium uppercase tracking-[0.14em] text-current/55">
                            {item.category}
                          </span>
                          <span className="block font-display text-lg leading-[1.08] md:text-xl">
                            {item.title}
                          </span>
                          <span className="mt-1 line-clamp-2 block text-sm font-medium leading-relaxed text-current/65">
                            {item.excerpt}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                ))
              ) : (
                <div className="grid min-h-48 place-items-center p-6 text-center">
                  <div>
                    <p className="font-display text-3xl leading-none">No signal found.</p>
                    <p className="mt-2 text-sm font-medium text-ink/60">
                      Try music, radio, kiosk, program, or broadcast.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      <nav
        aria-label="Main navigation"
        className="hidden border-t-[0.5px] border-ink md:block"
      >
        <ul className="mx-auto flex max-w-[1500px] flex-wrap justify-center px-2 sm:px-4 md:px-6">
          {navLinks.map((item) => (
            <li key={item.label} className="group relative shrink-0">
              {item.label === "PRESS" ? (
                <>
                  <a
                    href={item.href}
                    className="block px-3 py-2.5 text-[11px] font-black uppercase transition hover:bg-accent sm:px-4 md:px-5 md:py-3 md:text-[12px]"
                  >
                    {item.label}
                  </a>
                  <div className="invisible absolute left-0 top-full z-50 min-w-48 border border-ink bg-paper opacity-0 shadow-hard transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {pressMenuLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="block border-b-[0.5px] border-ink px-3 py-2 text-[11px] font-black uppercase last:border-b-0 hover:bg-accent"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <a
                  href={item.href}
                  className="block px-3 py-2.5 text-[11px] font-black uppercase transition hover:bg-accent sm:px-4 md:px-5 md:py-3 md:text-[12px]"
                >
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div
        id="jangan-menu"
        className={`border-t-[0.5px] border-ink bg-paper ${
          menuOpen ? "block" : "hidden"
        }`}
      >
        <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-5 md:grid-cols-[1.2fr_0.8fr_0.8fr] md:px-6 md:py-7">
          <nav aria-label="Collapsed navigation">
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
              Explore
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 md:grid-cols-2">
              {navLinks.map((item) => (
                <div key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b-[0.5px] border-ink py-2 font-display text-xl leading-none transition hover:bg-accent md:text-2xl"
                  >
                    {item.label}
                  </a>
                  {item.label === "PRESS" ? (
                    <div className="grid gap-1 py-2">
                      {pressMenuLinks.slice(1).map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className="text-xs font-black uppercase tracking-[0.14em] text-ink/60 hover:text-ink"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </nav>

          <div>
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
              Current Signal
            </p>
            <div className="border border-ink bg-accent p-4">
              <p className="font-display text-3xl leading-none">Thirstday Hout #22</p>
              <p className="mt-3 text-sm font-bold leading-relaxed">
                Music showcase, Bandung, 17 July 2026.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-black uppercase tracking-[0.18em] text-ink/60">
              Contact
            </p>
            <a href={mailtoHref()} className="block font-bold hover:text-ink/60">
              {siteConfig.contact.email}
            </a>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { label: "Instagram", href: siteConfig.social.instagram },
                { label: "YouTube", href: siteConfig.social.youtube },
                { label: "Spotify", href: siteConfig.social.spotify }
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="border-[0.5px] border-ink px-3 py-2 text-xs font-black uppercase transition hover:bg-ink hover:text-paper"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
