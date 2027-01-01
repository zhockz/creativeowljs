"use client";

import { useEffect } from "react";

/**
 * Scroll animations for /portfolio: section headings, photos, films, service cards and the
 * contact block slide in as they reach the screen (photos in a short cascade), and a red bar
 * under the header shows how far down the page you are. Renders nothing.
 */
export default function PortfolioEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pf");
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets: [string, string][] = [
      [".pf-head", "pf-rv"],
      [".pf-row figure", "pf-rv pf-rv-photo"],
      [".pf-film", "pf-rv"],
      [".pf-services > div", "pf-rv"],
      [".pf-more", "pf-rv"],
      [".pf-contact h2, .pf-contact-row", "pf-rv"],
    ];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      }),
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" },
    );
    const vh = window.innerHeight;
    targets.forEach(([sel, cls]) => {
      root.querySelectorAll<HTMLElement>(sel).forEach((el) => {
        // Cascade items that share a parent (photos in a row, film and service cards).
        const i = Array.prototype.indexOf.call(el.parentElement?.children ?? [], el);
        el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
        const onScreen = el.getBoundingClientRect().top < vh;
        el.classList.add(...cls.split(" "));
        if (onScreen) el.classList.add("on"); // already visible: don't hide it
        else io.observe(el);
      });
    });

    // Scroll progress under the header
    const bar = document.createElement("div");
    bar.className = "pf-progress";
    bar.setAttribute("aria-hidden", "true");
    root.querySelector(".pf-header")?.appendChild(bar);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      bar.remove();
    };
  }, []);

  return null;
}
