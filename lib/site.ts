// Central settings — change these and the whole site (SEO, contact, sitemap) follows.
export const SITE = {
  name: "Creative Owl",
  url: "https://creative-owl.com",
  title: "Creative Owl | Photography, Videography & Web Design Philippines",
  shortTitle: "Creative Owl | Photography, Videography & Web Design",
  description:
    "Philippine digital media studio for professional photography, cinematic videography, and website design & development. Get a free quote today.",
  tagline: "We capture. We create. We code.",
  /** Shown on the site and in Google's business details */
  publicEmail: "info@creative-owl.com",
  /** Where contact-form inquiries are delivered (override with the CONTACT_TO env var in Vercel) */
  formEmail: "zhockz@gmail.com",
  phonePlaceholder: "+63 9XX XXX XXXX",
  facebook: "https://www.facebook.com/CreativeOwl",
  /** WhatsApp number in international format, digits only (used for the wa.me link) */
  whatsapp: "639398262489",
  whatsappDisplay: "+63 939 826 2489",
  youtube: "https://www.youtube.com/@CreativeOwlPH",
  ogImage: "/assets/images/og-image.png",
  logo: "/assets/icons/icon-512.png",
} as const;
