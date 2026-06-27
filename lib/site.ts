export const siteConfig = {
  name: "JANGAN",
  url: "https://jangan.example",
  description: "Independent music and creative culture from the ground up.",
  contact: {
    email: "hello@jangan.example",
    whatsappNumber: "6281200000000",
    whatsappDisplay: "+62 812 0000 0000"
  },
  social: {
    instagram: "https://instagram.com/",
    youtube: "https://youtube.com/",
    tiktok: "https://tiktok.com/",
    spotify: "https://open.spotify.com/"
  },
  pressKit: {
    profile: "/submissions#press-kit",
    logoPack: "/submissions#press-kit",
    mediaNotes: "/submissions#press-kit",
    programmingDeck: "/submissions#press-kit"
  }
};

export function mailtoHref(subject?: string) {
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${siteConfig.contact.email}${query}`;
}

export function whatsappHref(message?: string) {
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${siteConfig.contact.whatsappNumber}${query}`;
}

export function absoluteUrl(path = "/") {
  return new URL(path, siteConfig.url).toString();
}

export function shareUrls(title: string, url: string) {
  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  return {
    x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`
  };
}
