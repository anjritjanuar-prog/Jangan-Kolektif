export type PressArticle = {
  slug: string;
  title: string;
  category: "Music" | "Culture";
  author: string;
  excerpt: string;
  date: string;
  image: string;
  body: string[];
};

export type ReleaseReview = {
  slug: string;
  title: string;
  artist: string;
  type: string;
  author: string;
  excerpt: string;
  date: string;
  image: string;
  label: string;
  format: string;
  body: string[];
};

export const featuredArticle = {
  slug: "inside-the-new-rooms-where-bandungs-independent-sound-keeps-moving",
  title: "Inside the New Rooms Where Bandung's Independent Sound Keeps Moving",
  category: "Music",
  author: "JANGAN Press",
  excerpt:
    "A field note on intimate venues, handmade flyers, late arrivals, and the people keeping small-room culture loud.",
  date: "June 2026",
  image: "/dummy/1.webp",
  body: [
    "Small rooms have a different kind of volume. The speakers may be modest, the stage might only be a corner, but the room remembers every hand that tapes a flyer, carries an amp, checks a cable, and waits at the door.",
    "Bandung's independent sound keeps moving because it is built on practical intimacy. People share backlines, pass around recordings, borrow lights, and make space for new bands before there is any formal infrastructure to hold them.",
    "The scene is less about a single venue than a pattern of return. A coffee table becomes a ticket desk. A wall becomes an archive. A late set becomes the reason someone starts another project.",
    "JANGAN follows these rooms because they show culture before it becomes polished. They are where friendships, experiments, failures, and first songs become public."
  ]
} satisfies PressArticle;

export const articles = [
  {
    slug: "how-small-venues-keep-the-city-listening",
    title: "How Small Venues Keep the City Listening",
    category: "Music",
    author: "Nadia Putri",
    excerpt:
      "Notes on sound crews, door splits, shared backlines, and the rooms where bands learn how to move.",
    date: "June 2026",
    image: "/dummy/2.webp",
    body: [
      "A small venue works because people keep showing up before the show starts. Sound checks, door lists, cables, borrowed stands, and informal agreements make the night possible long before the first song.",
      "These rooms are training grounds. Bands learn pacing, crowds learn trust, and organizers learn how to keep a night generous without pretending the work is easy.",
      "The city listens through these compact systems. It listens through imperfect acoustics, conversations near the door, and the small decisions that let another gig happen next month."
    ]
  },
  {
    slug: "the-archive-lives-in-receipts-stickers-and-street-corners",
    title: "The Archive Lives in Receipts, Stickers, and Street Corners",
    category: "Culture",
    author: "Culture Desk",
    excerpt: "Collecting the small printed matter that remembers a city.",
    date: "May 2026",
    image: "/dummy/3.webp",
    body: [
      "Not every archive sits in a clean room. Some of it is folded inside a pocket, stuck to a pole, printed on a receipt, or saved because someone felt strange throwing it away.",
      "Street corners collect evidence. They hold old event posters, quick menus, handwritten notes, and the residue of gatherings that were never officially documented.",
      "To keep these fragments is to admit that culture often arrives as a small object first. The city leaves clues before it writes history."
    ]
  },
  {
    slug: "poster-walls-zine-tables-and-the-soft-power-of-scene-memory",
    title: "Poster Walls, Zine Tables, and the Soft Power of Scene Memory",
    category: "Culture",
    author: "Culture Desk",
    excerpt:
      "A look at the printed traces, informal archives, and everyday objects that hold a community together.",
    date: "May 2026",
    image: "/dummy/4.webp",
    body: [
      "A poster wall does more than announce events. It layers time. New flyers sit beside torn corners from older nights, and the wall becomes a public memory that anyone can read without asking permission.",
      "Zine tables work the same way. They are sales points, meeting points, and temporary libraries. They make independent work physical enough to be held, traded, marked, and carried home.",
      "Scene memory survives through these soft systems. Not official enough to feel distant, not casual enough to disappear completely."
    ]
  }
] satisfies PressArticle[];

export const pressArticles = [featuredArticle, ...articles];

export const releaseReviews = [
  {
    slug: "rumah-kecil-tarrkam",
    title: "Rumah Kecil",
    artist: "Tarrkam",
    type: "Album",
    author: "Raka Ibrahim",
    excerpt:
      "A warm, grainy record about city edges, borrowed rooms, and the strange optimism of staying independent.",
    date: "June 2026",
    image: "/dummy/5.jpg",
    label: "Self-released",
    format: "Digital / Tape",
    body: [
      "Rumah Kecil sounds like a record made close to the floor. The guitars stay warm, the percussion keeps a human looseness, and the songs move with the patience of people who know the room they are recording in.",
      "Tarrkam turns domestic scale into emotional scale. The record is not small because it lacks ambition; it is small because it chooses detail over spectacle.",
      "What stays after the final track is the feeling of a band trusting texture, distance, and imperfect light."
    ]
  },
  {
    slug: "transit-malam-laut-kecil",
    title: "Transit Malam",
    artist: "Laut Kecil",
    type: "Single",
    author: "Nadia Putri",
    excerpt: "A late-night synth-pop cut with soft percussion and a clean emotional hook.",
    date: "June 2026",
    image: "/dummy/6.webp",
    label: "Independent",
    format: "Digital Single",
    body: [
      "Transit Malam understands the strange quiet of moving through a city after everything has started to close. Its synth line feels simple at first, then slowly becomes the emotional spine of the song.",
      "The vocal keeps its distance without feeling cold. It gives the track a clean hook, but the best moments are the spaces between phrases.",
      "As a single, it works because it knows when to stop. Nothing is overexplained."
    ]
  },
  {
    slug: "noon-market-tape-dapur-kolektif",
    title: "Noon Market Tape",
    artist: "Dapur Kolektif",
    type: "EP",
    author: "JANGAN Radio",
    excerpt: "Field recordings, loose guitar, and food-stall ambience folded into four patient tracks.",
    date: "May 2026",
    image: "/dummy/images.jfif",
    label: "Kitchen Archive",
    format: "Digital EP",
    body: [
      "Noon Market Tape is less a conventional EP than a set of open windows. Food-stall ambience, passing voices, and loose guitar phrases become the structure instead of decoration.",
      "Dapur Kolektif lets the field recordings remain present. They are not cleaned into background texture; they keep their social life.",
      "The result is patient and tactile, a small document of sound that understands public space as rhythm."
    ]
  },
  {
    slug: "sisi-b-ruang-sempit",
    title: "Sisi B",
    artist: "Ruang Sempit",
    type: "Album",
    author: "Dimas Pratama",
    excerpt: "A scrappy guitar record that turns small-room pressure into something generous.",
    date: "May 2026",
    image: "/dummy/1.webp",
    label: "Room Notes",
    format: "Digital Album",
    body: [
      "Sisi B feels like a band refusing to sand down its edges. The guitars scrape, the drums push ahead, and the whole record carries the pressure of a room that is slightly too small for the sound inside it.",
      "That pressure becomes the record's charm. Ruang Sempit writes with urgency, but the songs are generous enough to let hooks appear through the noise.",
      "It is a reminder that roughness can be a form of care when it comes from paying attention to where the songs actually live."
    ]
  }
] satisfies ReleaseReview[];

export function getPressArticleBySlug(slug: string) {
  return pressArticles.find((article) => article.slug === slug);
}

export function getPressArticlesByCategory(category: PressArticle["category"]) {
  return pressArticles.filter((article) => article.category === category);
}

export function getRelatedPressArticles(slug: string, limit = 3) {
  return pressArticles.filter((article) => article.slug !== slug).slice(0, limit);
}

export function getRelatedPressArticlesByCategory(slug: string, category: PressArticle["category"], limit = 3) {
  const sameCategory = pressArticles.filter(
    (article) => article.slug !== slug && article.category === category
  );
  const fallback = pressArticles.filter(
    (article) => article.slug !== slug && article.category !== category
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}

export function getAdjacentPressArticles(slug: string) {
  const currentIndex = pressArticles.findIndex((article) => article.slug === slug);

  if (currentIndex < 0) {
    return {
      previous: undefined,
      next: undefined
    };
  }

  return {
    previous: pressArticles[currentIndex - 1],
    next: pressArticles[currentIndex + 1]
  };
}

export function getReadingTime(body: string[]) {
  const words = body.join(" ").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function getReleaseReviewBySlug(slug: string) {
  return releaseReviews.find((review) => review.slug === slug);
}

export function getRelatedReleaseReviews(slug: string, limit = 3) {
  return releaseReviews.filter((review) => review.slug !== slug).slice(0, limit);
}

export function getAdjacentReleaseReviews(slug: string) {
  const currentIndex = releaseReviews.findIndex((review) => review.slug === slug);

  if (currentIndex < 0) {
    return {
      previous: undefined,
      next: undefined
    };
  }

  return {
    previous: releaseReviews[currentIndex - 1],
    next: releaseReviews[currentIndex + 1]
  };
}
