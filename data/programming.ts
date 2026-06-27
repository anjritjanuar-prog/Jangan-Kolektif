export type Program = {
  slug: string;
  title: string;
  category: string;
  location: string;
  date: string;
  time: string;
  address: string;
  status: string;
  ticketUrl: string;
  description: string;
  lineup: string[];
  rundown: string[];
  image: string;
  posterImage: string;
};

export const programs = [
  {
    slug: "thirstday-hout-22",
    title: "Thirstday Hout #22",
    category: "Music Showcase",
    location: "Bandung",
    date: "17 July 2026",
    time: "19:00 - late",
    address: "JANGAN Room, Bandung",
    status: "RSVP Open",
    ticketUrl: "#",
    description:
      "A small-room showcase for new independent music, built around close listening, informal exchange, and the energy of a room that still feels handmade.",
    lineup: ["Tarrkam", "Laut Kecil", "Ruang Sempit", "Guest selector: Dita Prananda"],
    rundown: ["Doors open", "Opening selector", "Live showcase", "After-room listening"],
    image: "/programming/thirstday-poster.png",
    posterImage: "/programming/thirstday-poster.png"
  },
  {
    slug: "open-frame-micro-cinema",
    title: "Open Frame: Micro Cinema",
    category: "Film Screening",
    location: "Jakarta",
    date: "24 July 2026",
    time: "18:30 - 22:00",
    address: "Independent screening room, Jakarta",
    status: "Free Entry",
    ticketUrl: "#",
    description:
      "A screening night for short films, visual diaries, and unfinished moving-image work, followed by conversation with the makers and audience.",
    lineup: ["Short film program", "Visual diary selection", "Post-screening conversation"],
    rundown: ["Guest arrival", "Screening block one", "Break", "Screening block two", "Discussion"],
    image: "/programming/TDS_21_FA_FIX.png",
    posterImage: "/programming/TDS_21_FA_FIX.png"
  },
  {
    slug: "table-talk-food-memory",
    title: "Table Talk: Food Memory",
    category: "Community Dinner",
    location: "Yogyakarta",
    date: "02 August 2026",
    time: "17:00 - 21:00",
    address: "Community kitchen, Yogyakarta",
    status: "Limited Seats",
    ticketUrl: "#",
    description:
      "A dinner and conversation program about food memory, family recipes, street tables, and the social life that gathers around a shared meal.",
    lineup: ["Community dinner", "Recipe memory session", "Printed menu archive"],
    rundown: ["Table opens", "Dinner service", "Conversation", "Archive exchange"],
    image: "/programming/TDS_VOL_20_ARTATIX_TEMPLATE_ADJUSTMENT.png",
    posterImage: "/programming/TDS_VOL_20_ARTATIX_TEMPLATE_ADJUSTMENT.png"
  },
  {
    slug: "signal-room-listening-session",
    title: "Signal Room: Listening Session",
    category: "Listening Session",
    location: "Bandung",
    date: "09 August 2026",
    time: "19:30 - 22:30",
    address: "Listening room, Bandung",
    status: "Limited Seats",
    ticketUrl: "#",
    description:
      "A focused listening session for new independent releases, guest selections, and audio notes from the JANGAN Radio desk.",
    lineup: ["JANGAN Radio", "Guest selector: Nadia Putri", "Open listening notes"],
    rundown: ["Room opens", "Selected playback", "Notes exchange", "Closing signal"],
    image: "/programming/04.jpg",
    posterImage: "/programming/04.jpg"
  }
] satisfies Program[];

export function getProgramBySlug(slug: string) {
  return programs.find((program) => program.slug === slug);
}

export function getUpcomingPrograms(limit?: number) {
  return typeof limit === "number" ? programs.slice(0, limit) : programs;
}
