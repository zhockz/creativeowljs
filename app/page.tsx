import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Why from "@/components/Why";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ClientEffects from "@/components/ClientEffects";
import { SITE } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      alternateName: "Creative Owl Digital Media",
      url: `${SITE.url}/`,
      logo: `${SITE.url}${SITE.logo}`,
      email: SITE.publicEmail,
      telephone: `+${SITE.whatsapp}`,
      sameAs: [SITE.facebook, SITE.youtube],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        email: SITE.publicEmail,
        telephone: `+${SITE.whatsapp}`,
        areaServed: "PH",
        availableLanguage: ["English", "Filipino"],
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      description: "Digital media studio offering photography, videography, and website design & development.",
      url: `${SITE.url}/`,
      image: `${SITE.url}${SITE.ogImage}`,
      logo: `${SITE.url}${SITE.logo}`,
      email: SITE.publicEmail,
      telephone: `+${SITE.whatsapp}`,
      sameAs: [SITE.facebook, SITE.youtube],
      areaServed: { "@type": "Country", name: "Philippines" },
      parentOrganization: { "@id": `${SITE.url}/#organization` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Creative Owl Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Photography", description: "Portraits, weddings and events, product and e-commerce, food and lifestyle, corporate and branding photography with professional retouching." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Videography", description: "Brand and promo films, event and wedding films, social reels, interviews, aerial footage, editing and colour grading." } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design & Development", description: "UI/UX design, business and portfolio websites, landing pages, e-commerce stores, responsive builds, SEO, hosting and care." } },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: `${SITE.url}/`,
      name: SITE.name,
      publisher: { "@id": `${SITE.url}/#organization` },
      inLanguage: "en-PH",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <Hero />
      <Marquee />
      <main>
        <Services />
        <Process />
        <Why />
        <Contact />
      </main>
      <Footer />
      <ClientEffects />
    </>
  );
}
