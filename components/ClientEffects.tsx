"use client";

import { useEffect } from "react";

/**
 * Page-wide effects that work on the server-rendered markup:
 * scroll reveals, number counters, card spotlight and owl eyes that follow the pointer.
 * Renders nothing.
 */
export default function ClientEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll reveal (.rv elements and the process line)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      }),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".rv, #steps").forEach((el) => io.observe(el));

    // Counters
    const co = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const el = e.target as HTMLElement;
        const to = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        if (reduce) { el.textContent = to + suffix; return; }
        let t0: number | null = null;
        const step = (t: number) => {
          t0 ??= t;
          const p = Math.min((t - t0) / 1600, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = "0" + suffix;
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 },
    );
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => co.observe(el));

    // Card spotlight follows the pointer
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".card"));
    const onCardMove = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener("pointermove", onCardMove));

    // Owl eyes follow the pointer
    const onMove = (e: PointerEvent) => {
      document.querySelectorAll<SVGSVGElement>("svg.mark").forEach((svg) => {
        const r = svg.getBoundingClientRect();
        if (!r.width) return;
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(6, d / 40);
        svg.querySelectorAll<SVGGElement>(".pupil").forEach((p) => {
          p.style.transform = `translate(${(dx / d) * m}px,${(dy / d) * m}px)`;
        });
      });
    };
    window.addEventListener("pointermove", onMove);

    return () => {
      io.disconnect();
      co.disconnect();
      cards.forEach((c) => c.removeEventListener("pointermove", onCardMove));
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
