"use client";

import { useEffect, useState } from "react";
import { OwlMark } from "./Logo";

/**
 * Animated loading screen shown on every page while it loads: the owl pops in and blinks,
 * a red ring turns around it, then the screen fades away once the page is ready.
 * Shows for at least 0.7 s so it never just flickers, and the CSS hides it after 4 s anyway
 * (in case JavaScript is slow or off), so it can never block the page.
 */
export default function Preloader() {
  const [state, setState] = useState<"show" | "hide" | "gone">("show");

  useEffect(() => {
    const start = performance.now();
    let t1: ReturnType<typeof setTimeout>, t2: ReturnType<typeof setTimeout>;
    const done = () => {
      const wait = Math.max(0, 700 - (performance.now() - start));
      t1 = setTimeout(() => {
        setState("hide");
        t2 = setTimeout(() => setState("gone"), 700);
      }, wait);
    };
    if (document.readyState === "complete") done();
    else window.addEventListener("load", done, { once: true });
    return () => { window.removeEventListener("load", done); clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (state === "gone") return null;
  return (
    <div className={`preloader${state === "hide" ? " out" : ""}`} aria-hidden="true">
      <div className="pl-stage">
        <span className="pl-ring" />
        <span className="pl-ring pl-ring2" />
        <OwlMark className="mark pl-owl" />
      </div>
      <div className="pl-word">Creative <b>Owl</b></div>
      <div className="pl-bar"><span /></div>
    </div>
  );
}
