import {
  authors,
  pressArticles,
  products,
  programs,
  releaseReviews,
  videos
} from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

const staticRoutes = [
  "",
  "/about",
  "/programming",
  "/radio",
  "/press",
  "/press/music",
  "/press/culture",
  "/press/ulasan-rilisan",
  "/kiosk",
  "/broadcast",
  "/contact",
  "/submissions"
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries = staticRoutes.map((route) => ({
    url: absoluteUrl(route || "/"),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));

  const pressEntries = pressArticles.map((article) => ({
    url: absoluteUrl(`/press/${article.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const reviewEntries = releaseReviews.map((review) => ({
    url: absoluteUrl(`/press/ulasan-rilisan/${review.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7
  }));

  const programEntries = programs.map((program) => ({
    url: absoluteUrl(`/programming/${program.slug}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7
  }));

  const kioskEntries = products.map((product) => ({
    url: absoluteUrl(`/kiosk/${product.slug}`),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.65
  }));

  const broadcastEntries = videos.map((video) => ({
    url: absoluteUrl(`/broadcast/${video.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.65
  }));

  const authorEntries = authors.map((author) => ({
    url: absoluteUrl(`/authors/${author.slug}`),
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5
  }));

  return [
    ...staticEntries,
    ...pressEntries,
    ...reviewEntries,
    ...programEntries,
    ...kioskEntries,
    ...broadcastEntries,
    ...authorEntries
  ];
}
