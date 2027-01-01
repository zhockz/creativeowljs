import { ArrowRight, Bolt, Heart, Target } from "./Icons";

const CARDS = [
  { Icon: Target, title: "All-in-one studio", text: "Photo, video and web from one team, so your visuals and your website tell the same story." },
  { Icon: Bolt, title: "Fast turnaround", text: "Clear timelines and quick delivery, without cutting corners on quality." },
  { Icon: Heart, title: "Made for you", text: "No templates or cookie-cutter work. Every project is shaped around your brand and your goals." },
];

// Counters animate up from 0 when scrolled into view (see ClientEffects).
const COUNTERS = [
  { to: 3, suffix: "", label: "Core services" },
  { to: 4, suffix: "K", label: "Video resolution" },
  { to: 100, suffix: "%", label: "Responsive websites" },
  { to: 1, suffix: "", label: "Team for everything" },
];

export default function Why() {
  return (
    <section id="why">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">Why Creative Owl</span>
          <h2>Sharp eyes. <span className="red">Smart work.</span></h2>
          <p className="lead">Like an owl, we notice the details others miss, and we put them to work for your brand.</p>
        </div>
        <div className="why">
          {CARDS.map(({ Icon, title, text }, i) => (
            <div className={`card rv${i ? ` d${i}` : ""}`} key={title}>
              <div className="ic"><Icon /></div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="counters rv">
          {COUNTERS.map((c) => (
            <div key={c.label}>
              <b data-count={c.to} data-suffix={c.suffix}>{c.to}{c.suffix}</b>
              <span>{c.label}</span>
            </div>
          ))}
        </div>
        <div className="why-cta rv">
          <p>Seeing is believing. Browse the photos, films and websites we&apos;ve made.</p>
          <a href="/portfolio" className="btn btn-red">View our portfolio <ArrowRight /></a>
        </div>
      </div>
    </section>
  );
}
