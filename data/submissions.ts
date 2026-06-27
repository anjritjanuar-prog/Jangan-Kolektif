import { siteConfig } from "@/lib/site";

export type SubmissionChannel = {
  title: string;
  eyebrow: string;
  emailSubject: string;
  description: string;
  accepts: string[];
};

export type PressKitItem = {
  title: string;
  description: string;
  href: string;
};

export const submissionChannels = [
  {
    title: "Send a Release",
    eyebrow: "Music / Ulasan Rilisan",
    emailSubject: "Release Submission",
    description:
      "Albums, EPs, singles, mixtapes, and independent sound projects for JANGAN Press and Radio consideration.",
    accepts: ["Streaming link", "Release notes", "Artwork", "Artist contact"]
  },
  {
    title: "Submit a Program",
    eyebrow: "Programming",
    emailSubject: "Program Submission",
    description:
      "Showcases, screenings, talks, workshops, food tables, listening rooms, and community gatherings.",
    accepts: ["Program concept", "Date window", "Location", "Poster or visual reference"]
  },
  {
    title: "Send a Video",
    eyebrow: "Broadcast",
    emailSubject: "Broadcast Submission",
    description:
      "Live sessions, interviews, event recaps, visual diaries, and moving-image documents from the ground up.",
    accepts: ["Video link", "Short synopsis", "Credits", "Publish permission"]
  },
  {
    title: "Collaborate",
    eyebrow: "Community / Brand / Venue",
    emailSubject: "Collaboration Inquiry",
    description:
      "Partnerships, kiosk drops, editorial projects, pop-ups, venue takeovers, and cultural documentation.",
    accepts: ["Project idea", "Timeline", "Budget range if any", "Contact details"]
  }
] satisfies SubmissionChannel[];

export const pressKitItems = [
  {
    title: "Platform Profile",
    description: "Short description, editorial focus, and current platform scope.",
    href: siteConfig.pressKit.profile
  },
  {
    title: "Logo Pack",
    description: "Primary JANGAN logo files for approved editorial or partner use.",
    href: siteConfig.pressKit.logoPack
  },
  {
    title: "Media Notes",
    description: "Boilerplate, contact line, and preferred naming usage.",
    href: siteConfig.pressKit.mediaNotes
  },
  {
    title: "Programming Deck",
    description: "Reference deck for events, showcases, screenings, and kiosk activations.",
    href: siteConfig.pressKit.programmingDeck
  }
] satisfies PressKitItem[];
