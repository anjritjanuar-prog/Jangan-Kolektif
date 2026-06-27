export type Author = {
  name: string;
  slug: string;
  role: string;
  image: string;
  bio: string;
};

export const authors = [
  {
    name: "JANGAN Press",
    slug: "jangan-press",
    role: "Editorial Desk",
    image: "/dummy/1.webp",
    bio: "The JANGAN editorial desk documents independent music, culture, rooms, archives, and community movement."
  },
  {
    name: "Nadia Putri",
    slug: "nadia-putri",
    role: "Music Writer",
    image: "/dummy/2.webp",
    bio: "Nadia Putri writes about independent sound, small venues, listening rooms, and release culture."
  },
  {
    name: "Culture Desk",
    slug: "culture-desk",
    role: "Culture Desk",
    image: "/dummy/3.webp",
    bio: "The Culture Desk follows printed matter, everyday objects, informal archives, and scene memory."
  },
  {
    name: "Raka Ibrahim",
    slug: "raka-ibrahim",
    role: "Release Reviewer",
    image: "/dummy/4.webp",
    bio: "Raka Ibrahim reviews independent releases through texture, scene context, and listening habits."
  },
  {
    name: "JANGAN Radio",
    slug: "jangan-radio",
    role: "Radio Desk",
    image: "/dummy/5.jpg",
    bio: "JANGAN Radio collects mixtapes, field recordings, guest selections, and audio notes."
  },
  {
    name: "Dimas Pratama",
    slug: "dimas-pratama",
    role: "Release Reviewer",
    image: "/dummy/6.webp",
    bio: "Dimas Pratama writes about guitar records, small-room pressure, and independent release circulation."
  }
] satisfies Author[];

export function getAuthorByName(name: string) {
  return authors.find((author) => author.name === name);
}

export function getAuthorBySlug(slug: string) {
  return authors.find((author) => author.slug === slug);
}
