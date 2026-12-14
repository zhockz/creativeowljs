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
  /** Where contact-form inquiries are delivered (via FormSubmit) */
  formEmail: "zhockz@gmail.com",
  phonePlaceholder: "+63 9XX XXX XXXX",
  ogImage: "/assets/images/og-image.png",
  logo: "/assets/icons/icon-512.png",
} as const;

/** Auto-reply that FormSubmit emails to every person who sends an inquiry */
export const AUTORESPONSE =
  "Hi there! Thank you for reaching out to Creative Owl. We've received your inquiry and our team is already looking at it. " +
  "We'll get back to you as soon as possible with ideas and a free quote. In the meantime, feel free to reply to this email " +
  "if you'd like to add anything about your project. Talk soon! - The Creative Owl Team | Photography · Videography · Web Design & Development";
