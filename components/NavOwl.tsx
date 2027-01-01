"use client";

import { useEffect, useRef } from "react";
import { OwlMark } from "./Logo";

/**
 * The navbar owl, animated on every page: it pops in on load, blinks, its lens rings turn,
 * it glances around now and then, its pupils follow the pointer, and it hops on hover.
 * Motion is switched off for people who ask for less of it.
 */
export default function NavOwl() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = ref.current;
    if (!wrap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = wrap.querySelector("svg");
    if (!svg) return;
    const pupils = Array.from(svg.querySelectorAll<SVGGElement>(".pupil"));
    const onMove = (e: PointerEvent) => {
      const r = svg.getBoundingClientRect();
      if (!r.width) return;
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(6, d / 40);
      pupils.forEach((p) => { p.style.transform = `translate(${(dx / d) * m}px,${(dy / d) * m}px)`; });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <span className="nav-owl" ref={ref}>
      <OwlMark className="mark mark-sm" />
    </span>
  );
}
