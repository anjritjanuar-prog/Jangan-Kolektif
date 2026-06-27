"use client";

import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/ArticleCard";
import { SectionTitle } from "@/components/SectionTitle";

type PressItem = {
  slug?: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  image: string;
};

type FeaturedPressProps = {
  items: PressItem[];
};

export function FeaturedPress({ items }: FeaturedPressProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(items.map((item) => item.category)))],
    [items]
  );
  const visibleItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section className="mx-auto max-w-[1500px] px-4 py-10 md:px-6 md:py-14">
      <SectionTitle eyebrow="Press" title="Featured Press" action="Browse press" actionHref="/press" />
      <div className="mb-5 flex gap-2 overflow-x-auto">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`shrink-0 border-[0.5px] border-ink px-3 py-2 text-xs font-black uppercase transition ${
              activeCategory === category
                ? "bg-ink text-paper"
                : "bg-paper hover:bg-accent"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {visibleItems.map((article) => (
          <ArticleCard key={article.title} {...article} />
        ))}
      </div>
    </section>
  );
}
