"use client";

import { useEffect } from "react";

/**
 * Effects for /packages, working on the server-rendered markup:
 * scroll reveals, price count-ups, a pointer spotlight on cards, the red scroll-progress bar
 * and highlighting the menu link for the section on screen. Renders nothing.
 */
export default function PackagesEffects() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".pk");
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Scroll reveal
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    root.querySelectorAll(".pk-rv").forEach((el) => io.observe(el));

    // Prices count up when they come into view
    const co = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        co.unobserve(e.target);
        const el = e.target as HTMLElement;
        if (reduce || !Number(el.dataset.count)) return;
        let t0: number | null = null;
        const step = (t: number) => {
          t0 ??= t;
          const to = Number(el.dataset.count); // re-read: the currency picker may change it mid-count
          const p = Math.min((t - t0) / 1300, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
      { threshold: 0.6 },
    );
    root.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => co.observe(el));

    // Spotlight follows the pointer on cards
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".pk-card, .pk-jumpcard, .pk-addon"));
    const onCard = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    cards.forEach((c) => c.addEventListener("pointermove", onCard));

    // The big hero owl watches the pointer
    const owl = root.querySelector<SVGSVGElement>(".pk-hero-owl svg");
    const owlPupils = owl ? Array.from(owl.querySelectorAll<SVGGElement>(".pupil")) : [];
    const onPointer = (e: PointerEvent) => {
      if (!owl || reduce) return;
      const r = owl.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(7, d / 40);
      owlPupils.forEach((p) => { p.style.transform = `translate(${(dx / d) * m}px,${(dy / d) * m}px)`; });
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    // Scroll progress bar + active menu link
    const bar = root.querySelector<HTMLElement>(".pk-progress");
    const navLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('.pk-header nav a[href^="#"]'));
    const sections = navLinks
      .map((a) => document.querySelector<HTMLElement>(a.getAttribute("href")!))
      .filter((s): s is HTMLElement => !!s);
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar?.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
        const mark = window.innerHeight * 0.35;
        let active: HTMLElement | undefined;
        sections.forEach((s) => { if (s.getBoundingClientRect().top <= mark) active = s; });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) active = sections[sections.length - 1];
        navLinks.forEach((a) => a.classList.toggle("on", !!active && a.getAttribute("href") === `#${active.id}`));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      co.disconnect();
      cards.forEach((c) => c.removeEventListener("pointermove", onCard));
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return null;
}
