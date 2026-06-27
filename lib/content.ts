export {
  navItems,
  navLinks,
  heroFeatures,
  heroSlides
} from "@/data/home";

export {
  authors,
  getAuthorByName,
  getAuthorBySlug
} from "@/data/authors";

export {
  articles,
  featuredArticle,
  pressArticles,
  releaseReviews,
  getAdjacentPressArticles,
  getAdjacentReleaseReviews,
  getPressArticleBySlug,
  getPressArticlesByCategory,
  getReadingTime,
  getRelatedPressArticles,
  getRelatedPressArticlesByCategory,
  getRelatedReleaseReviews,
  getReleaseReviewBySlug
} from "@/data/press";
export type { PressArticle, ReleaseReview } from "@/data/press";

export {
  programs,
  getProgramBySlug,
  getUpcomingPrograms
} from "@/data/programming";
export type { Program } from "@/data/programming";

export {
  products,
  getProductBySlug,
  getRelatedProducts
} from "@/data/products";
export type { Product } from "@/data/products";

export {
  videos,
  getBroadcastVideoBySlug,
  getFeaturedBroadcastVideo,
  getRelatedBroadcastVideos
} from "@/data/broadcast";
export type { BroadcastVideo } from "@/data/broadcast";

export {
  radioEpisodes,
  radioItems,
  radioTracks,
  getLatestRadioEpisode,
  getRadioEpisodesByCategory
} from "@/data/radio";
export type { RadioEpisode } from "@/data/radio";

export {
  pressKitItems,
  submissionChannels
} from "@/data/submissions";
export type { PressKitItem, SubmissionChannel } from "@/data/submissions";
