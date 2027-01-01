"use client";

import { useEffect, useRef, useState } from "react";

type Link = { href: string; label: string };

/**
 * Menu for the portfolio and packages headers. On wide screens the links sit in the header;
 * at 900px and below they fold into a burger button that drops the menu down, like the homepage.
 * Closes on link tap, Escape, or a tap outside.
 */
export default function PageNav({ links, label }: { links: Link[]; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div className={`page-nav${open ? " open" : ""}`} ref={ref}>
      <nav aria-label={label} id={`menu-${label.toLowerCase()}`}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <button
        type="button"
        className="page-burger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={`menu-${label.toLowerCase()}`}
        onClick={() => setOpen((o) => !o)}
      >
        <span /><span /><span />
      </button>
    </div>
  );
}
