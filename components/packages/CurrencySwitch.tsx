"use client";

import { useEffect, useState, type CSSProperties } from "react";

type Code = "SAR" | "PHP" | "USD";
type Rates = { USD: number; PHP: number };

const FALLBACK: Rates = { USD: 1 / 3.75, PHP: 16.3 };
const CODES: Code[] = ["SAR", "PHP", "USD"];
const KEY = "co-currency-v2"; // v2: PHP became the default

/** Converts a SAR amount and rounds it to a friendly number (PHP to the nearest 10, USD to the nearest 1). */
function convert(sar: number, code: Code, rates: Rates) {
  if (code === "SAR") return sar;
  if (code === "PHP") return Math.round((sar * rates.PHP) / 10) * 10;
  return Math.round(sar * rates.USD);
}
const fmt = (n: number) => n.toLocaleString("en-US");

const running = new WeakMap<HTMLElement, number>();

/** Replays a CSS animation class on an element. */
function replay(el: Element, cls: string) {
  el.classList.remove(cls);
  void (el as HTMLElement).offsetWidth; // restart the animation
  el.classList.add(cls);
}

/** Rolls a number from its current value to the new one (about 0.7 s, easing out). */
function roll(el: HTMLElement, to: number) {
  const from = Number((el.textContent || "").replace(/[^\d.]/g, "")) || 0;
  cancelAnimationFrame(running.get(el) ?? 0);
  if (from === to) { el.textContent = fmt(to); return; }
  let t0: number | null = null;
  const step = (t: number) => {
    t0 ??= t;
    const p = Math.min((t - t0) / 700, 1);
    el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - p, 3))));
    if (p < 1) running.set(el, requestAnimationFrame(step));
  };
  running.set(el, requestAnimationFrame(step));
}

/**
 * Rewrites every price on the page. The server renders SAR; elements carry their SAR value in data attributes.
 * With `animate`, numbers roll to the new amount, labels flip in and the price cards glow briefly.
 */
function apply(code: Code, rates: Rates, animate = true) {
  const root = document.querySelector(".pk");
  if (!root) return;
  const motion = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Big card prices: <span class="pk-cur">SAR</span><span data-sar="1500" data-count="1500">1,500</span>
  root.querySelectorAll<HTMLElement>("[data-sar]").forEach((el) => {
    const v = convert(Number(el.dataset.sar), code, rates);
    el.dataset.count = String(v);
    if (motion) {
      roll(el, v);
      const price = el.closest(".pk-price");
      if (price) replay(price, "pk-glow-swap");
    } else el.textContent = fmt(v);
  });
  root.querySelectorAll<HTMLElement>(".pk-cur").forEach((el) => {
    el.textContent = code;
    if (motion) replay(el, "pk-flip");
  });
  // Text with prices in it, e.g. "from SAR 3,000 / month" or "SAR 350–800" (original kept in data-money)
  root.querySelectorAll<HTMLElement>("[data-money]").forEach((el) => {
    el.textContent = (el.dataset.money || "").replace(/SAR\s?([\d,]+)(?:–([\d,]+))?(\+)?/g, (_m, a: string, b?: string, plus?: string) => {
      const x = fmt(convert(Number(a.replace(/,/g, "")), code, rates));
      const y = b ? `–${fmt(convert(Number(b.replace(/,/g, "")), code, rates))}` : "";
      return `${code} ${x}${y}${plus ?? ""}`;
    });
    if (motion) replay(el, "pk-flip");
  });
  root.setAttribute("data-currency", code);
}

/**
 * Currency picker for /packages. PHP is the default (Philippines, Saudi Arabia, unknown); other countries
 * get USD (from /api/geo), and remembers a visitor's own choice. Add ?currency=PHP to the URL to test.
 */
export default function CurrencySwitch() {
  const [code, setCode] = useState<Code>("PHP");
  const [rates, setRates] = useState<Rates>(FALLBACK);

  useEffect(() => {
    let cancelled = false;
    const fromUrl = new URLSearchParams(location.search).get("currency")?.toUpperCase() as Code | undefined;
    let saved: Code | null = null;
    try { saved = localStorage.getItem(KEY) as Code | null; } catch {}
    const pick = (c?: string | null) => (c && CODES.includes(c as Code) ? (c as Code) : null);

    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null)
      .then((geo) => {
        if (cancelled) return;
        const r: Rates = geo?.rates?.PHP && geo?.rates?.USD ? geo.rates : FALLBACK;
        const c = pick(fromUrl) ?? pick(saved) ?? pick(geo?.currency) ?? "PHP";
        setRates(r);
        setCode(c);
        apply(c, r);
      });
    return () => { cancelled = true; };
  }, []);

  const choose = (c: Code) => {
    setCode(c);
    apply(c, rates);
    try { localStorage.setItem(KEY, c); } catch {}
  };

  return (
    <div className="pk-currency">
      <div className="pk-cur-switch" role="group" aria-label="Show prices in" style={{ "--i": CODES.indexOf(code) } as CSSProperties}>
        <span className="pk-cur-pill" aria-hidden="true" />
        {CODES.map((c) => (
          <button key={c} type="button" aria-pressed={code === c} className={code === c ? "on" : undefined} onClick={() => choose(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
