import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./packages.css";
import NavOwl from "@/components/NavOwl";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { OwlMark } from "@/components/Logo";
import SmoothScroll from "@/components/portfolio/SmoothScroll";
import PackagesEffects from "@/components/packages/PackagesEffects";
import CurrencySwitch from "@/components/packages/CurrencySwitch";
import {
  albumsUrl, customServices, eventPackage, eventTypes, portraitInclusions, portraitPackages, socialAddons, socialCompare, socialTiers, steps, weddingFeatures, weddingPackages,
} from "@/lib/packages";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Packages | Creative Owl",
  description:
    "Portrait sessions from SAR 500, wedding and event photo and video packages from SAR 1,700, monthly social media content from SAR 3,000, plus custom quotes for websites and commercial photography by Creative Owl.",
  alternates: { canonical: "/packages" },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    locale: "en_PH",
    url: "/packages",
    title: "Packages | Creative Owl",
    description: "Portrait, wedding and monthly social media content packages by Creative Owl.",
    images: [{ url: SITE.ogImage, width: 1200, height: 630, alt: "Creative Owl packages" }],
  },
};

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "#portrait", label: "Portrait" },
  { href: "#wedding", label: "Wedding" },
  { href: "#events", label: "Events" },
  { href: "#social-media", label: "Social Media" },
  { href: "#custom", label: "Custom" },
  { href: "#contact", label: "Contact" },
];

const fmt = (n: number) => n.toLocaleString("en-US");
const wa = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

const Check = () => (
  <svg className="pk-ic" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="#E5202E" />
    <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const Dash = () => (
  <svg className="pk-ic" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10.5" fill="none" stroke="#3f3f46" strokeWidth="1.5" />
    <path d="M8.5 12h7" stroke="#52525b" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
const ICONS: Record<string, React.ReactNode> = {
  studio: <><rect x="5" y="3" width="14" height="9" rx="1.5" /><path d="M9 7.5h6M12 12v9M8 21l4-4 4 4" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  shirt: <path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0z" />,
  photo: <><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="12" cy="12" r="3.5" /><path d="M8 5l1.5-2h5L16 5" /></>,
  cloud: <><path d="M7 18a4.5 4.5 0 0 1-.6-9A6 6 0 0 1 18 8.5a4.5 4.5 0 0 1-.5 9.5z" /><path d="M12 11v6M9.5 14.5 12 17l2.5-2.5" /></>,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />,
  video: <><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10.5l5-3v9l-5-3" /></>,
  cake: <><path d="M4 21h16v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z" /><path d="M4 16c2 1.5 4 1.5 5.3 0s4 -1.5 5.4 0 4 1.5 5.3 0M12 7v4M12 3.5c.8.8.8 2 0 2.5-.8-.5-.8-1.7 0-2.5z" /></>,
  crown: <><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" /></>,
  cap: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6" /></>,
  heart: <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20z" />,
  briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" /></>,
  glass: <><path d="M8 3h8l-1 7a3 3 0 0 1-6 0z" /><path d="M12 13v8M8.5 21h7" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  code: <><path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16" /></>,
  building: <><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18" /><path d="M8 7h4M8 11h4M8 15h4" /></>,
  frame: <><rect x="3" y="3" width="18" height="18" rx="1.5" /><rect x="7" y="7" width="10" height="10" /><path d="M7 15l3-3 2 2 2-2 3 3" /></>,
};
const Icon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);
const Arrow = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

function Download({ file, label, size }: { file: string; label: string; size: string }) {
  return (
    <a className="pk-dl pk-rv" href={`/downloads/${file}`} download target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
      </svg>
      <span><strong>{label}</strong><small>PDF · {size}</small></span>
    </a>
  );
}

function Price({ value, per }: { value: number; per?: string }) {
  return (
    <p className="pk-price">
      <span className="pk-cur">SAR</span>
      <span data-count={value} data-sar={value}>{fmt(value)}</span>
      {per && <span className="pk-per">{per}</span>}
    </p>
  );
}

export default function PackagesPage() {
  return (
    <>
    <div className="pk" id="top">
      <SmoothScroll />
      <PackagesEffects />
      <header className="pk-header">
        <div className="pk-progress" aria-hidden="true" />
        <div className="pk-wrap pk-header-row">
          <a className="pk-brand" href="/" aria-label="Creative Owl home">
            <NavOwl />
            <span>Creative <b>Owl</b></span>
          </a>
          <nav aria-label="Packages">
            {links.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <CurrencySwitch />
        </div>
      </header>

      <main>
        <section className="pk-hero">
          <div className="pk-orb pk-orb1" aria-hidden="true" />
          <div className="pk-orb pk-orb2" aria-hidden="true" />
          <div className="pk-wrap pk-hero-row">
            <div className="pk-hero-owl" aria-hidden="true">
              <span className="pk-ring" />
              <span className="pk-ring pk-ring2" />
              <OwlMark className="mark" />
              <span className="pk-chip pk-chip1">Portraits</span>
              <span className="pk-chip pk-chip3">Weddings</span>
              <span className="pk-chip pk-chip2">Events &amp; reels</span>
            </div>
            <div className="pk-hero-text">
            <p className="pk-eyebrow pk-in">Packages</p>
            <h1>
              <span className="pk-line"><span>Packages made</span></span>
              <span className="pk-line"><span>to fit <em>your story.</em></span></span>
            </h1>
            <p className="pk-lead pk-in pk-in2">
              A portrait to treasure, a wedding or event to remember, or a brand to grow online? Pick a
              package below. Every one of them can be tailored to you.
            </p>
            <div className="pk-jump">
              <a href="#portrait" className="pk-jumpcard pk-in pk-in3">
                <span className="pk-jump-k">Portrait</span>
                <strong>Solo, family &amp; friends</strong>
                <span className="pk-jump-p" data-money="from SAR 500">from SAR 500</span>
                <Arrow />
              </a>
              <a href="#wedding" className="pk-jumpcard pk-in pk-in4">
                <span className="pk-jump-k">Wedding</span>
                <strong>Photo &amp; video coverage</strong>
                <span className="pk-jump-p" data-money="from SAR 1,700">from SAR 1,700</span>
                <Arrow />
              </a>
              <a href="#events" className="pk-jumpcard pk-in pk-in5">
                <span className="pk-jump-k">Events</span>
                <strong>Birthdays, pageants &amp; more</strong>
                <span className="pk-jump-p" data-money="SAR 1,700">SAR 1,700</span>
                <Arrow />
              </a>
              <a href="#social-media" className="pk-jumpcard pk-in pk-in6">
                <span className="pk-jump-k">Social media</span>
                <strong>Monthly content packages</strong>
                <span className="pk-jump-p" data-money="from SAR 3,000 / month">from SAR 3,000 / month</span>
                <Arrow />
              </a>
              <a href="#custom" className="pk-jumpcard pk-in pk-in7">
                <span className="pk-jump-k">Custom</span>
                <strong>Websites, product &amp; architecture</strong>
                <span className="pk-jump-p">custom quote</span>
                <Arrow />
              </a>
            </div>
            </div>
          </div>
        </section>

        {/* ---------- PORTRAIT ---------- */}
        <section id="portrait" className="pk-band">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">Portrait packages</p>
                <h2>Every face has <em>a story.</em></h2>
              </div>
              <p>
                Timeless portraits of you and the people you love: solo, with family or with friends,
                styled your way and captured in our studio or anywhere you choose.
              </p>
            </div>

            <div className="pk-portrait">
              <div className="pk-pp">
                {portraitPackages.map((p, i) => (
                  <article key={p.name} className={`pk-card pk-rv${"featured" in p && p.featured ? " pk-featured" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
                    <span className="pk-pp-ic"><Icon name={p.icon} /></span>
                    <p className="pk-tier">{p.name}</p>
                    <Price value={p.price} per="/session" />
                    <p className="pk-ideal">{p.text}</p>
                    <p className="pk-who"><Check />Solo, family or friends</p>
                    <a className="pk-btn pk-card-btn" href={wa(`Hi Creative Owl! I'd like to book a portrait session: ${p.name} (SAR ${fmt(p.price)}).`)} target="_blank" rel="noopener">
                      Book {p.name.toLowerCase()}
                    </a>
                  </article>
                ))}
              </div>
              <div className="pk-incl pk-rv">
                <h3>Every session includes</h3>
                <ul>
                  {portraitInclusions.map((x) => (
                    <li key={x.title}>
                      <span className="pk-incl-ic"><Icon name={x.icon} /></span>
                      <span><b>{x.title}</b><span>{x.text}</span></span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pk-note pk-rv pk-note-solo"><span aria-hidden="true">✦</span><p><b>Good to know:</b> attires and any extra props for your theme are provided by you. Tell us your idea and we&apos;ll help you plan the look.</p></div>
            <Download file="Creative-Owl-Portrait-Packages.pdf" label="Download portrait packages" size="1.9 MB" />

          </div>
        </section>

        {/* ---------- WEDDING ---------- */}
        <section id="wedding" className="pk-band pk-alt">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">Wedding packages</p>
                <h2>Your big day, <em>beautifully told.</em></h2>
              </div>
              <p>
                Every package covers your prenup or save-the-date shoot, your wedding ceremony at the
                consulate and your reception, with all files delivered via Google Drive.
              </p>
            </div>

            <div className="pk-grid4">
              {weddingPackages.map((p, i) => (
                <article key={p.n} className={`pk-card pk-rv${p.featured ? " pk-featured" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
                  {p.featured && <span className="pk-badge">Most complete</span>}
                  <p className="pk-tier">Package {p.n}</p>
                  <Price value={p.price} />
                  <p className="pk-type">{p.type}</p>
                  <ul className="pk-list">
                    {weddingFeatures.map((f) => (
                      <li key={f.label} className={f.included[i] ? undefined : "pk-off"}>
                        {f.included[i] ? <Check /> : <Dash />}
                        <span>{f.label}</span>
                        {!f.included[i] && <span className="pk-sr"> (not included)</span>}
                      </li>
                    ))}
                  </ul>
                  <a className="pk-btn pk-card-btn" href={wa(`Hi Creative Owl! I'm interested in Wedding Package ${p.n} (SAR ${fmt(p.price)}).`)} target="_blank" rel="noopener">
                    Book package {p.n}
                  </a>
                </article>
              ))}
            </div>

            <div className="pk-notes">
              <div className="pk-note pk-rv"><span aria-hidden="true">✦</span><p><b>All packages are customizable.</b> Tell us what you need and we&apos;ll tailor a package for you.</p></div>
              <div className="pk-note pk-rv" style={{ transitionDelay: "90ms" }}><span aria-hidden="true">✦</span><p><b>Discounts available</b> depending on your requirements. Just ask us.</p></div>
            </div>

            <a className="pk-albums pk-rv" href={albumsUrl} target="_blank" rel="noopener">
              <span className="pk-albums-ic" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z" /><path d="M8 8h6M8 12h6" /></svg>
              </span>
              <span>
                <strong>See sample wedding albums</strong>
                <span>Browse what your digital album could look like, on Google Drive.</span>
              </span>
              <Arrow />
            </a>
            <Download file="Creative-Owl-Wedding-Packages.pdf" label="Download wedding packages" size="1.6 MB" />
          </div>
        </section>

        {/* ---------- EVENTS ---------- */}
        <section id="events" className="pk-band">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">Event packages</p>
                <h2>Big moments deserve <em>more than phone photos.</em></h2>
              </div>
              <p>
                Birthdays, pageants and every celebration in between. You enjoy the party while we catch
                the laughs, the lights and the little moments you&apos;d otherwise miss.
              </p>
            </div>

            <div className="pk-events">
              <article className="pk-card pk-featured pk-rv pk-ev-card">
                <span className="pk-badge">All-in-one</span>
                <span className="pk-pp-ic"><Icon name="video" /></span>
                <p className="pk-tier">{eventPackage.name}</p>
                <Price value={eventPackage.price} per="/event" />
                <p className="pk-ideal">Photos and a highlight video of your event, in one simple package.</p>
                <ul className="pk-ev-incl">
                  {eventPackage.inclusions.map((x) => (
                    <li key={x.title}>
                      <span className="pk-incl-ic"><Icon name={x.icon} /></span>
                      <span><b>{x.title}</b><span>{x.text}</span></span>
                    </li>
                  ))}
                </ul>
                <a className="pk-btn pk-card-btn" href={wa(`Hi Creative Owl! I'd like to book event coverage (SAR ${fmt(eventPackage.price)}) for my event.`)} target="_blank" rel="noopener">
                  Book your event
                </a>
              </article>

              <div className="pk-ev-side pk-rv" style={{ transitionDelay: "90ms" }}>
                <h3>Events we cover</h3>
                <ul className="pk-ev-types">
                  {eventTypes.map((t, i) => (
                    <li key={t.label} style={{ animationDelay: `${i * 0.35}s` }}>
                      <span className="pk-incl-ic"><Icon name={t.icon} /></span>
                      {t.label}
                    </li>
                  ))}
                </ul>
                <blockquote className="pk-quote">
                  “The cake gets eaten and the balloons come down, but the memories stay in every frame.”
                </blockquote>
                <p className="pk-ev-note">Message us with your date and venue to check availability.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- SOCIAL MEDIA ---------- */}
        <section id="social-media" className="pk-band pk-alt">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">Monthly social media packages</p>
                <h2>Pick the plan that fits <em>your brand.</em></h2>
              </div>
              <p>
                From a steady monthly presence to full cinematic production, every package includes
                professionally shot and edited reels and photos for your social media.
              </p>
            </div>

            <div className="pk-grid4 pk-grid3">
              {socialTiers.map((t, i) => (
                <article key={t.name} className={`pk-card pk-rv${t.featured ? " pk-featured" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}>
                  {t.featured && <span className="pk-badge">Premium</span>}
                  <p className="pk-tier">{t.name}</p>
                  <Price value={t.price} per="/month" />
                  <p className="pk-type pk-ideal">{t.idealFor}</p>
                  <ul className="pk-stats">
                    <li><b>{t.reels}</b> edited reels</li>
                    <li><b>{t.photos}</b> edited photos</li>
                    <li><b>{t.sessions}</b> shooting {t.sessions === 1 ? "session" : "sessions"}</li>
                    <li><span>Color grading:</span> <b>{t.grading}</b></li>
                  </ul>
                  <a className="pk-btn pk-card-btn" href={wa(`Hi Creative Owl! I'm interested in the ${t.name} social media package (SAR ${fmt(t.price)}/month).`)} target="_blank" rel="noopener">
                    Choose {t.name}
                  </a>
                </article>
              ))}
            </div>

            <h3 className="pk-sub pk-rv">Compare packages side by side</h3>
            <p className="pk-swipe">Swipe the table to see every package →</p>
            <div className="pk-table-wrap pk-rv" tabIndex={0} role="region" aria-label="Social media package comparison">
              <table className="pk-table">
                <thead>
                  <tr>
                    <th scope="col">Deliverables</th>
                    {socialTiers.map((t) => (
                      <th scope="col" key={t.name} className={t.featured ? "pk-hl" : undefined}>
                        {t.name}<small data-money={`SAR ${fmt(t.price)}/mo`}>SAR {fmt(t.price)}/mo</small>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {socialCompare.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.values.map((v, i) => (
                        <td key={i} className={socialTiers[i].featured ? "pk-hl" : undefined}>
                          {v === "Included" ? <><Check /><span className="pk-sr">Included</span></> : v === "—" ? <span className="pk-none" aria-label="Not included">—</span> : v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="pk-sub pk-rv">Additional services</h3>
            <div className="pk-addons">
              {socialAddons.map((a, i) => (
                <div key={a.service} className="pk-addon pk-rv" style={{ transitionDelay: `${(i % 5) * 60}ms` }}>
                  <p>{a.service}</p>
                  {a.charge.startsWith("+") ? <strong>{a.charge}</strong> : <strong data-money={`SAR ${a.charge}`}>SAR {a.charge}</strong>}
                  <span>{a.basis}</span>
                </div>
              ))}
            </div>
            <p className="pk-fine pk-rv">Base prices are in Saudi Riyal (SAR). Additional-service prices are suggested charges. Drone videography is subject to permits.</p>
            <Download file="Creative-Owl-Social-Media-Packages.pdf" label="Download social media packages" size="280 KB" />
          </div>
        </section>

        {/* ---------- CUSTOM QUOTES ---------- */}
        <section id="custom" className="pk-band">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">Custom quotes</p>
                <h2>Need something <em>made to measure?</em></h2>
              </div>
              <p>
                Websites, product shoots and architectural photography are planned around your project,
                so we price them one by one. Message us and we&apos;ll reply with the details.
              </p>
            </div>
            <div className="pk-custom">
              {customServices.map((c, i) => (
                <article key={c.id} id={c.id} className="pk-card pk-rv pk-cq" style={{ transitionDelay: `${i * 90}ms` }}>
                  <span className="pk-pp-ic"><Icon name={c.icon} /></span>
                  <p className="pk-tier">{c.tag}</p>
                  <h3>{c.title}</h3>
                  <p className="pk-ideal">{c.text}</p>
                  <ul className="pk-list">
                    {c.points.map((pt) => (
                      <li key={pt}><Check /><span>{pt}</span></li>
                    ))}
                  </ul>
                  <p className="pk-cq-price">Price: <b>custom quote</b></p>
                  <div className="pk-cq-btns">
                    <a className="pk-btn" href={wa(c.message)} target="_blank" rel="noopener">Message us on WhatsApp</a>
                    <a className="pk-btn pk-ghost" href={`mailto:${SITE.publicEmail}?subject=${encodeURIComponent(c.tag + " inquiry")}`}>Email us</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- HOW IT WORKS ---------- */}
        <section className="pk-band pk-alt">
          <div className="pk-wrap">
            <div className="pk-head pk-rv">
              <div>
                <p className="pk-eyebrow">How we get started</p>
                <h2>Four simple <em>steps.</em></h2>
              </div>
            </div>
            <ol className="pk-steps">
              {steps.map((s, i) => (
                <li key={s.title} className="pk-rv" style={{ transitionDelay: `${i * 110}ms` }}>
                  <span className="pk-num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

    </div>
    <Contact
      eyebrow="Ready to book?"
      title="Found your package?"
      highlight="Let's lock in your date."
      end=""
      lead="Tell us which package caught your eye, or ask us to tailor one just for you. We'll check availability and send you all the details."
    />
    <Footer />
    </>
  );
}
