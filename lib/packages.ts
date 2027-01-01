// Content for /packages. Edit prices and inclusions here; the page follows.
import social from "./social-packages.json";

export type WeddingPackage = { n: number; price: number; type: string; featured?: boolean };

/** What each wedding package includes, in package order (1–4). */
export const weddingFeatures: { label: string; included: [boolean, boolean, boolean, boolean] }[] = [
  { label: "Prenup / save the date", included: [true, true, true, true] },
  { label: "Wedding ceremony (consulate)", included: [true, true, true, true] },
  { label: "Wedding reception", included: [true, true, true, true] },
  { label: "Photography", included: [true, true, true, true] },
  { label: "Videography", included: [false, false, true, true] },
  { label: "Wedding digital album", included: [false, true, false, true] },
  { label: "Digital copy via Google Drive", included: [true, true, true, true] },
];

export const weddingPackages: WeddingPackage[] = [
  { n: 1, price: 1700, type: "Photos only" },
  { n: 2, price: 2200, type: "Photos only, with album" },
  { n: 3, price: 2700, type: "Photos and video" },
  { n: 4, price: 3200, type: "Photos and video, with album", featured: true },
];

export const albumsUrl = "https://drive.google.com/drive/folders/1opeP4_rVnW09tVHEQoxibgH91RVsY279";

type Cell = string | number;
const row = (label: string) => social.rows.find((r) => r.label === label)!.values as Cell[];

export const socialTiers = social.tiers.map((name, i) => ({
  name,
  price: row("Monthly price (SAR)")[i] as number,
  idealFor: row("Ideal for")[i] as string,
  reels: row("Edited reels")[i],
  photos: row("Edited photographs")[i],
  sessions: row("Shooting sessions")[i],
  grading: row("Color grading")[i] as string,
  featured: i === social.tiers.length - 1,
}));

/** Rows for the comparison table (price and "ideal for" are shown on the cards instead). */
export const socialCompare = social.rows
  .filter((r) => r.label !== "Monthly price (SAR)" && r.label !== "Ideal for")
  .map((r) => ({ label: r.label, values: r.values as Cell[] }));

export const socialAddons = social.addons;

export const steps = [
  { title: "Discover", text: "Tell us about your brand or your big day, your goals and your budget." },
  { title: "Plan", text: "We pick the right package and plan concepts, shots and schedule with you." },
  { title: "Create", text: "We shoot, film and edit, with revisions included in your package." },
  { title: "Deliver", text: "Your finished photos and videos arrive ready to share, on time." },
];

// ---------- Portrait packages ----------
export const portraitPackages = [
  { name: "Studio Shoot", price: 500, icon: "studio", text: "A relaxed session in our studio, with professional lighting and a clean, polished look." },
  { name: "Outside the Studio", price: 700, icon: "pin", text: "We come to a location you love: a park, your home, the beach or anywhere that tells your story.", featured: true },
] as const;

export const portraitInclusions = [
  { icon: "shirt", title: "Up to 3 outfit changes", text: "Bring up to three of your own attires and switch looks during the shoot." },
  { icon: "photo", title: "All your best shots, in high resolution", text: "Every good photo from your session is yours to keep, in full high resolution." },
  { icon: "cloud", title: "Easy digital delivery", text: "Download your photos anytime via Google Drive or WeTransfer." },
  { icon: "spark", title: "Your theme, brought to life", text: "Share your concept and we'll shoot it your way. Props for your theme are provided by you." },
  { icon: "frame", title: "A framed A4 print", text: "Pick your favorite photo and take it home printed in A4 size, framed and ready to hang." },
] as const;

// ---------- Event packages ----------
export const eventPackage = {
  name: "Event coverage",
  price: 1700,
  inclusions: [
    { icon: "photo", title: "Photo coverage", text: "Candid moments, décor, guests and every highlight of your event, captured beautifully." },
    { icon: "video", title: "Video highlights, at least 3 minutes", text: "A cinematic highlight film of your day that's made for sharing." },
  ],
};

export const eventTypes = [
  { icon: "cake", label: "Birthdays" },
  { icon: "crown", label: "Pageants" },
  { icon: "spark", label: "Debuts" },
  { icon: "cap", label: "Graduations" },
  { icon: "heart", label: "Christenings" },
  { icon: "briefcase", label: "Corporate events" },
  { icon: "glass", label: "Parties and celebrations" },
  { icon: "plus", label: "And other events" },
];

// ---------- Custom-quote services ----------
export const customServices = [
  {
    id: "web",
    icon: "code",
    tag: "Web design & development",
    title: "A website built around your business",
    text: "Every project is different, so we quote each one. Tell us what you need and we'll plan the right website for you.",
    points: ["Business and portfolio websites", "Landing pages", "Online stores", "UI/UX design", "SEO, hosting and care"],
    message: "Hi Creative Owl! I'd like to know more about your web design and development services.",
  },
  {
    id: "commercial",
    icon: "building",
    tag: "Product & architectural photography",
    title: "Photos that sell your products and spaces",
    text: "Pricing depends on the number of products, rooms or locations. Send us the details and we'll send you a quote.",
    points: ["Product photos for online stores and catalogs", "Food and menu photography", "Hotels, restaurants and interiors", "Building exteriors and real estate"],
    message: "Hi Creative Owl! I'd like to know more about your product and architectural photography.",
  },
];
