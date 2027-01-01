"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Eased wheel scrolling and section links (header space comes from scroll-padding-top). Off for people who ask for less motion. */
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | undefined;

    const apply = () => {
      lenis?.destroy();
      lenis = reduce.matches
        ? undefined
        : new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
    };

    // The photo viewer pauses page scrolling while it is open.
    const pause = () => lenis?.stop();
    const resume = () => lenis?.start();

    apply();
    reduce.addEventListener("change", apply);
    window.addEventListener("viewer:open", pause);
    window.addEventListener("viewer:close", resume);
    return () => {
      reduce.removeEventListener("change", apply);
      window.removeEventListener("viewer:open", pause);
      window.removeEventListener("viewer:close", resume);
      lenis?.destroy();
    };
  }, []);

  return null;
}
