import Image from "next/image";
import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./portfolio.css";
import Header from "@/components/portfolio/Header";
import SmoothScroll from "@/components/portfolio/SmoothScroll";
import Gallery from "@/components/portfolio/Gallery";
import Films from "@/components/portfolio/Films";
import { films, photoSections, services, strips } from "@/lib/work";
import { SITE } from "@/lib/site";

// /portfolio — deliberately not linked from the homepage menu.
export const metadata: Metadata = {
  title: "Portfolio | Creative Owl",
  description: "Selected photography, video and web work by Creative Owl, a digital media studio.",
  alternates: { canonical: "/portfolio" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PH",
    url: "/portfolio",
    title: "Portfolio | Creative Owl",
    description: "Selected photography, video and web work by Creative Owl, a digital media studio.",
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: "Creative Owl portfolio" }],
  },
};

export default function PortfolioPage() {
  return (
    <div className="pf">
      <SmoothScroll />
      <Header />
      <main>
        <section className="pf-hero">
          <div className="pf-wrap pf-hero-row">
            <h1>
              We capture.
              <br />
              We create.
              <br />
              <span>We code.</span>
            </h1>
            <div className="pf-intro">
              <p className="pf-former">Formerly known as Lois Cristobal Photography</p>
              <p>
                What started with one photographer and one camera is now a full creative team. Same
                sharp eye, now behind your photos, films and website. Pick a subject below and dive in.
              </p>
            </div>
          </div>
          <div className="pf-wrap pf-strips">
            {strips.map((s, i) => (
              <a key={s.id} href={`#${s.id}`}>
                <Image
                  src={s.image.src}
                  width={s.image.width}
                  height={s.image.height}
                  alt=""
                  sizes="(max-width: 760px) 100vw, 320px"
                  loading="eager"
                  fetchPriority={i === 0 ? "high" : undefined}
                  style={{ objectPosition: s.pos }}
                />
                <span>{s.label}</span>
              </a>
            ))}
          </div>
        </section>

        <div id="photo">
          {photoSections.map((s) => (
            <section key={s.id} id={s.id} className="pf-band">
              <div className="pf-wrap">
                <div className="pf-head">
                  <h2>{s.title}</h2>
                  <p>{s.intro}</p>
                </div>
                <Gallery rows={s.rows} title={s.title} />
              </div>
            </section>
          ))}
        </div>

        <section id="video" className="pf-band">
          <div className="pf-wrap">
            <div className="pf-head">
              <h2>Video</h2>
              <p>
                From sunset seas to graduation day, every story deserves to move. Press play on our
                own films and our collaborations with <strong className="pf-credit">Popott Buenafe</strong>,
                where cinematic visuals meet real emotion.
              </p>
            </div>
            <Films films={films} />
            <p className="pf-more">
              More films: <a href="https://www.facebook.com/CreativeOwl/" target="_blank" rel="noopener">Facebook</a>
            </p>
          </div>
        </section>

        <section id="web" className="pf-band">
          <div className="pf-wrap">
            <div className="pf-head">
              <h2>What we offer</h2>
              <p>
                Why juggle three teams when one can do it all? We shoot the photos, film the video and
                build the website they live on, so your brand looks sharp everywhere. See our own build at{" "}
                <a href="https://creative-owl.com">creative-owl.com</a>.
              </p>
            </div>
            <div className="pf-services">
              {services.map((s) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="pf-contact">
        <div className="pf-wrap">
          <h2>Got something in mind? Let&apos;s bring it to life.</h2>
          <div className="pf-contact-row">
            <a className="pf-btn" href="mailto:info@creative-owl.com">info@creative-owl.com</a>
            <a className="pf-btn pf-ghost" href="https://wa.me/639398262489">WhatsApp +63 939 826 2489</a>
            <a className="pf-btn pf-ghost" href="https://www.facebook.com/CreativeOwl">facebook.com/CreativeOwl</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
