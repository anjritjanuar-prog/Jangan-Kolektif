export type Product = {
  slug: string;
  title: string;
  category: string;
  price: string;
  status: string;
  image: string;
  description: string;
  details: string[];
  options: string[];
  stockNote: string;
};

export const products = [
  {
    slug: "ground-notes-vol-01",
    title: "Ground Notes Vol. 01",
    category: "Zine",
    price: "IDR 90K",
    status: "New Drop",
    image: "/Kiosk/Brain_Dead_Fantasy_Games_Zine_Front_optimized.webp",
    description:
      "A small-run printed zine collecting field notes, scene fragments, program traces, and visual documentation from the JANGAN desk.",
    details: ["A5 format", "Limited print", "Black and white interior", "Local pickup available"],
    options: ["A5", "Staple bound", "Pickup / shipping"],
    stockNote: "Limited print run"
  },
  {
    slug: "night-program-print",
    title: "Night Program Print",
    category: "Poster",
    price: "IDR 120K",
    status: "Limited",
    image: "/Kiosk/Fantasy_Fest_Hat_Black_Front_optimized.webp",
    description:
      "A graphic print object from the JANGAN table, made for walls, rooms, stalls, and temporary archives.",
    details: ["Poster print", "Limited batch", "Ships rolled", "Frame not included"],
    options: ["A3", "Rolled", "No frame"],
    stockNote: "Limited batch"
  },
  {
    slug: "jangan-field-tee",
    title: "JANGAN Field Tee",
    category: "T-shirt",
    price: "IDR 240K",
    status: "Ready Stock",
    image: "/Kiosk/The_Fly_Tshirt_Black_Front_optimized.webp",
    description:
      "A wearable field object for programs, kiosks, late shows, and everyday signal carrying.",
    details: ["Cotton tee", "Regular fit", "Sizes by request", "Ready stock"],
    options: ["S", "M", "L", "XL"],
    stockNote: "Ready stock by size"
  },
  {
    slug: "local-signal-7-inch",
    title: "Local Signal 7-inch",
    category: "Record",
    price: "IDR 180K",
    status: "Preorder",
    image: "/Kiosk/Brain_Dead_x_Star_Wars_Dark_Empire_Leia_Tshirt_White_Front_optimized.webp",
    description:
      "A physical release placeholder for local sounds, audio notes, and small-run music objects from the JANGAN ecosystem.",
    details: ["Preorder item", "Limited quantity", "Includes insert", "Shipping quoted after order"],
    options: ["7-inch", "Insert included", "Preorder"],
    stockNote: "Preorder allocation"
  }
] satisfies Product[];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3) {
  return products.filter((product) => product.slug !== slug).slice(0, limit);
}
