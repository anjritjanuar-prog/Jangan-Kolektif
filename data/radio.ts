export const radioItems = ["Latest Mixtape", "Monthly Picks", "Guest Selection"];

export const radioTracks = [
  "Kitchen Radio - Bandung After Dark",
  "Soft Distortion - Monthly Picks",
  "Guest Selection - Dita Prananda",
  "Transit Hour - Late Night Signal"
];

export type RadioEpisode = {
  title: string;
  category: string;
  host: string;
  duration: string;
  date: string;
  image: string;
  tracks: string[];
};

export const radioEpisodes = [
  {
    title: "Signal 06: Late Night Transit",
    category: "Latest Mixtape",
    host: "JANGAN Radio",
    duration: "42 min",
    date: "June 2026",
    image: "/dummy/2.webp",
    tracks: [
      "Kitchen Radio - Bandung After Dark",
      "Soft Distortion - Monthly Picks",
      "Transit Hour - Late Night Signal"
    ]
  },
  {
    title: "Monthly Picks: Small Rooms",
    category: "Monthly Picks",
    host: "Nadia Putri",
    duration: "35 min",
    date: "June 2026",
    image: "/dummy/3.webp",
    tracks: [
      "Laut Kecil - Transit Malam",
      "Ruang Sempit - Sisi B",
      "Tarrkam - Rumah Kecil"
    ]
  },
  {
    title: "Guest Selection: Dita Prananda",
    category: "Guest Selection",
    host: "Dita Prananda",
    duration: "51 min",
    date: "May 2026",
    image: "/dummy/4.webp",
    tracks: [
      "Morning Market Color Study",
      "Noon Tape Extract",
      "After-room Listening Notes"
    ]
  }
] satisfies RadioEpisode[];

export function getLatestRadioEpisode() {
  return radioEpisodes[0];
}

export function getRadioEpisodesByCategory(category: string) {
  return radioEpisodes.filter((episode) => episode.category === category);
}
