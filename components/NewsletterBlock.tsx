export function NewsletterBlock() {
  return (
    <section className="mx-auto max-w-[1500px] px-4 py-12 md:px-6 md:py-16">
      <div className="grid gap-8 border border-ink bg-accent p-5 md:grid-cols-[1.3fr_1fr] md:p-8">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.2em]">Newsletter</p>
          <h2 className="font-display text-4xl leading-[0.98] md:text-5xl">
            Notes from the field
          </h2>
          <p className="mt-4 max-w-2xl text-lg font-bold leading-relaxed">
            Get cultural notes, programs, playlists, and new releases from JANGAN.
          </p>
        </div>
        <form className="flex flex-col justify-end gap-3">
          <label className="sr-only" htmlFor="newsletter-email">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="EMAIL ADDRESS"
            className="h-14 border border-ink bg-paper px-4 text-base font-black uppercase outline-none placeholder:text-ink/60 focus:bg-white"
          />
          <button className="h-14 border border-ink bg-ink px-5 text-sm font-black uppercase text-paper transition hover:bg-paper hover:text-ink">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
