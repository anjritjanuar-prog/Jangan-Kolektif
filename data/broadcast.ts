export type BroadcastVideo = {
  slug: string;
  title: string;
  category: string;
  image: string;
  featured?: boolean;
  duration: string;
  date: string;
  description: string;
};

export const videos = [
  {
    slug: "basement-frequencies-live-at-jangan",
    title: "Basement Frequencies: Live at JANGAN",
    category: "Live Session",
    image: "/dummy/1.webp",
    featured: true,
    duration: "24 min",
    date: "June 2026",
    description:
      "A live session document from the JANGAN room, tracking close-range sound, room tone, and the small gestures that happen between songs."
  },
  {
    slug: "talking-posters-process-and-public-walls",
    title: "Talking Posters, Process, and Public Walls",
    category: "Interview",
    image: "/dummy/2.webp",
    duration: "18 min",
    date: "June 2026",
    description:
      "A conversation about poster culture, informal archives, and the public surfaces that keep creative scenes visible."
  },
  {
    slug: "thirstday-hout-room-notes",
    title: "THIRSTDAY HOUT: Room Notes",
    category: "Event Recap",
    image: "/dummy/3.webp",
    duration: "12 min",
    date: "May 2026",
    description:
      "A recap of a JANGAN programming night, from load-in details to crowd movement and after-room listening."
  },
  {
    slug: "morning-market-color-study",
    title: "Morning Market Color Study",
    category: "Visual Diary",
    image: "/dummy/4.webp",
    duration: "09 min",
    date: "May 2026",
    description:
      "A visual diary built from public color, market texture, passing sound, and the ordinary pace of a morning route."
  }
] satisfies BroadcastVideo[];

export function getBroadcastVideoBySlug(slug: string) {
  return videos.find((video) => video.slug === slug);
}

export function getFeaturedBroadcastVideo() {
  return videos.find((video) => video.featured) ?? videos[0];
}

export function getRelatedBroadcastVideos(slug: string, limit = 3) {
  return videos.filter((video) => video.slug !== slug).slice(0, limit);
}
