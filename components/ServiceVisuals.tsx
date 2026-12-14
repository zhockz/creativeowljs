"use client";

import { useEffect, useState } from "react";

/* ---------- Photography: viewfinder, auto-focus, shutter flash ---------- */
export function PhotoVisual() {
  const [shot, setShot] = useState(427);
  useEffect(() => {
    // one new photo per shutter flash (matches the 4.5s CSS animation)
    const t = setInterval(() => setShot((n) => n + 1), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="vis rv" aria-hidden="true">
      <div className="scene">
        <div className="sun" />
        <svg className="mtn" viewBox="0 0 400 160" preserveAspectRatio="none">
          <path d="M0,160 L0,96 L70,40 L120,84 L180,22 L250,98 L300,60 L400,120 L400,160 Z" fill="#1f1f23" />
          <path d="M0,160 L0,128 L90,84 L160,120 L230,76 L320,124 L400,100 L400,160 Z" fill="#0c0c0e" />
        </svg>
      </div>
      <div className="vf">
        <div className="thirds" />
        <div className="frame"><i /><i /><i /><i /></div>
      </div>
      <div className="focus" />
      <div className="flash" />
      <div className="shots">IMG_{String(shot).padStart(4, "0")}.RAW</div>
      <div className="hud">
        <span>ISO <b>200</b></span><span><b>1/250</b>s</span><span>f/<b>2.8</b></span><span>AF‑C ●</span>
      </div>
    </div>
  );
}

/* ---------- Videography: monitor, REC, timecode, scrolling timeline ---------- */
const pad = (n: number) => String(n).padStart(2, "0");
const strip = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} />);

export function VideoVisual() {
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFrame((f) => f + 1), 40); // 25 fps
    return () => clearInterval(t);
  }, []);
  const tc = `${pad(Math.floor(frame / 90000) % 24)}:${pad(Math.floor(frame / 1500) % 60)}:${pad(Math.floor(frame / 25) % 60)}:${pad(frame % 25)}`;

  return (
    <div className="vis rv" aria-hidden="true">
      <div className="ed">
        <div className="monitor">
          <div className="bars">{strip(7)}</div>
          <div className="play" />
          <div className="rectag"><span className="rec" />REC</div>
          <div className="tc">{tc}</div>
        </div>
        <div className="timeline">
          <div className="playhead" />
          <div className="trk v"><div className="strip">{strip(16)}</div></div>
          <div className="trk v"><div className="strip" style={{ animationDuration: "18s" }}>{strip(16)}</div></div>
          <div className="trk a"><div className="strip">{strip(16)}</div></div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Web: browser with live-typing code + building layout, phone ---------- */
type Tok = [kind: "c" | "k" | "s" | "n", text: string];
const SRC: Tok[] = [
  ["c", "// creativeowl.dev"], ["k", "<section "], ["s", 'class="hero">'], ["n", "\n  "], ["k", "<h1>"], ["s", "Your Brand"], ["k", "</h1>"], ["n", "\n  "],
  ["k", "<p>"], ["s", "Fast. Responsive."], ["k", "</p>"], ["n", "\n  "], ["k", "<a "], ["s", 'class="btn">'], ["n", "\n    "], ["s", "Get started"], ["n", "\n  "],
  ["k", "</a>"], ["n", "\n"], ["k", "</section>"], ["n", "\n\n"], ["c", "/* mobile-first ✓ */"], ["n", "\n"], ["k", "@media "], ["s", "(max-width:600px)"], ["n", "\n"], ["c", "/* SEO ready ✓ */"],
];
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function WebVisual() {
  const [html, setHtml] = useState('<span class="cursor"></span>');

  useEffect(() => {
    let i = 0, j = 0, out = "", timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (i >= SRC.length) {
        timer = setTimeout(() => { i = 0; j = 0; out = ""; tick(); }, 2500);
        return;
      }
      const [kind, text] = SRC[i];
      if (kind === "n") { out += text; i++; }
      else {
        if (j === 0) out += `<span class="${kind}">`;
        out += esc(text[j]); j++;
        if (j >= text.length) { out += "</span>"; i++; j = 0; }
      }
      setHtml(out + (j > 0 ? "</span>" : "") + '<span class="cursor"></span>');
      timer = setTimeout(tick, kind === "n" ? 60 : 35);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="vis rv" aria-hidden="true">
      <div className="web">
        <div className="browser">
          <div className="bbar"><i /><i /><i /><span>https://yourbrand.com</span></div>
          <div className="bbody">
            <div className="code" dangerouslySetInnerHTML={{ __html: html }} />
            <div className="prev">
              <i className="h" /><i className="t1" /><i className="t2" />
              <div className="row"><i /><i /><i /></div>
              <i className="btnx" />
            </div>
          </div>
        </div>
        <div className="phone"><div className="scr"><i className="h" /><i className="l" /><i className="l2" /><i className="l" /><i className="b" /></div></div>
        <div className="lighthouse"><span>99</span><span>100</span></div>
      </div>
    </div>
  );
}
