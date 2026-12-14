import { OwlMark } from "./Logo";
import { ArrowRight, CameraSimple, CodeBrackets } from "./Icons";

function Lens() {
  return (
    <svg className="lens" viewBox="0 0 400 400">
      <defs>
        <radialGradient id="glass" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#3a0b10" />
          <stop offset=".55" stopColor="#120708" />
          <stop offset="1" stopColor="#050505" />
        </radialGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2a2e" />
          <stop offset="1" stopColor="#0d0d0f" />
        </linearGradient>
      </defs>
      <circle cx="200" cy="200" r="196" fill="url(#rim)" stroke="#232326" strokeWidth={2} />
      <g className="spin"><circle cx="200" cy="200" r="182" fill="none" stroke="#3f3f46" strokeWidth={10} strokeDasharray="2 6" /></g>
      <g className="spin rev"><circle cx="200" cy="200" r="164" fill="none" stroke="#E5202E" strokeWidth={2} strokeDasharray="40 14 4 14" opacity={0.9} /></g>
      <text style={{ fontFamily: "var(--font-mono), monospace" }} fontSize="11" fill="#71717a" letterSpacing="3">
        <textPath href="#tp" startOffset="0">CREATIVE OWL · 35mm f/1.4 · DIGITAL MEDIA · ∞ · 4K · </textPath>
      </text>
      <path id="tp" d="M200,200 m-150,0 a150,150 0 1,1 300,0 a150,150 0 1,1 -300,0" fill="none" />
      <circle cx="200" cy="200" r="138" fill="url(#glass)" stroke="#000" strokeWidth={4} />
      <g className="iris">
        <g fill="#0a0a0b" stroke="#2a2a2e" strokeWidth={1.5}>
          <path d="M200,72 L310,136 L262,164 L200,128 Z" />
          <path d="M310,136 L310,264 L262,236 L262,164 Z" />
          <path d="M310,264 L200,328 L200,272 L262,236 Z" />
          <path d="M200,328 L90,264 L138,236 L200,272 Z" />
          <path d="M90,264 L90,136 L138,164 L138,236 Z" />
          <path d="M90,136 L200,72 L200,128 L138,164 Z" />
        </g>
      </g>
      <ellipse cx="160" cy="140" rx="46" ry="22" fill="#fff" opacity={0.07} transform="rotate(-35 160 140)" />
      <circle cx="200" cy="200" r="138" fill="none" stroke="#E5202E" strokeWidth={1} opacity={0.5} />
    </svg>
  );
}

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="gridbg" />
      <div className="wrap">
        <div>
          <span className="eyebrow" style={{ animation: "fadeup .8s ease both" }}>Photography · Videography · Web Design</span>
          <h1>
            <span className="ln"><span>We capture.</span></span>
            <span className="ln"><span>We create.</span></span>
            <span className="ln"><span className="red">We code.</span></span>
          </h1>
          <p className="lead">
            Creative Owl is a digital media studio in the Philippines that brings your brand to life with striking photography,
            cinematic video, and websites that look sharp and perform even better — all under one roof.
          </p>
          <div className="cta">
            <a href="#contact" className="btn btn-red">Get a free quote <ArrowRight /></a>
            <a href="#services" className="btn btn-ghost">Explore services</a>
          </div>
          <div className="stats">
            <div className="stat"><b>3<i>-in-1</i></b><span>Photo · Video · Web</span></div>
            <div className="stat"><b>4K<i>.</i></b><span>Cinematic footage</span></div>
            <div className="stat"><b>100<i>%</i></b><span>Mobile-ready sites</span></div>
          </div>
        </div>

        <div className="lens-stage" aria-hidden="true">
          <Lens />
          <div className="hero-owl"><OwlMark /></div>
          <div className="chip c1"><CameraSimple />Photography</div>
          <div className="chip c2"><span className="rec" />REC · Videography</div>
          <div className="chip c3"><CodeBrackets />Web Design &amp; Dev</div>
        </div>
      </div>
      <a href="#services" className="scroll-hint" aria-label="Scroll down" />
    </header>
  );
}
