import { PhotoVisual, VideoVisual, WebVisual } from "./ServiceVisuals";

const SERVICES = [
  {
    num: "01 / Photography",
    title: "Photos that stop the scroll.",
    text: "Professional studio and on-location photography lit, shot and retouched to make people, products and moments look their absolute best. Every image is delivered edited, colour-graded and ready for print or social.",
    tags: ["Portraits & headshots", "Weddings & events", "Product & e‑commerce", "Food & lifestyle", "Corporate & branding", "Professional retouching"],
    Visual: PhotoVisual,
  },
  {
    num: "02 / Videography",
    title: "Stories in motion.",
    text: "Cinematic videos from concept and script to shoot, edit, colour grade and sound. We create content that moves people, whether it's a brand film, a wedding highlight or a 15-second reel.",
    tags: ["Brand & promo films", "Event & wedding films", "Reels, TikTok & Shorts", "Interviews & testimonials", "Aerial / drone footage", "Editing & colour grading"],
    Visual: VideoVisual,
  },
  {
    num: "03 / Website Design & Development",
    title: "Websites built to impress — and convert.",
    text: "Custom-designed, fast, mobile-first websites that turn visitors into clients. We design, build and launch every site, then keep supporting it, with SEO basics and analytics set up from day one.",
    tags: ["UI / UX design", "Business & portfolio sites", "Landing pages", "E‑commerce stores", "Responsive & fast", "SEO, hosting & care"],
    Visual: WebVisual,
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="svc-head">
          <div className="rv">
            <span className="eyebrow">What we do</span>
            <h2 id="services-title">Three crafts.<br /><span className="red">One sharp vision.</span></h2>
          </div>
          <p className="lead rv d1">
            From the first frame to the final line of code, we handle every piece of your visual story so it looks consistent
            everywhere your audience finds you.
          </p>
        </div>

        {SERVICES.map(({ num, title, text, tags, Visual }) => (
          <article className="svc" key={num}>
            <Visual />
            <div className="rv d1">
              <span className="num">{num}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
