"use client";

import { useEffect, useState } from "react";
import { OwlMark, Wordmark } from "./Logo";
import { Menu } from "./Icons";

const LINKS = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#why", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={solid ? "solid" : undefined}>
      <div className="wrap">
        <a href="#top" className="brand" aria-label="Creative Owl home">
          <OwlMark className="mark-sm" eyeClass="e2" />
          <Wordmark className="wm-sm" tagline={false} />
        </a>
        <div className={`links${open ? " open" : ""}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
        <a href="#contact" className="btn btn-red">Start a project</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <Menu />
        </button>
      </div>
    </nav>
  );
}
