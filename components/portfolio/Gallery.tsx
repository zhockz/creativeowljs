"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/work";

/** Rows of uncropped photos at equal height. Select one to see it larger. */
export default function Gallery({ rows, title }: { rows: Photo[][]; title: string }) {
  const photos = rows.flat();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  useEffect(() => {
    if (index !== null && !dialog.current?.open) {
      dialog.current?.showModal();
      window.dispatchEvent(new Event("viewer:open"));
    }
  }, [index]);

  const close = () => dialog.current?.close();
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));

  return (
    <>
      {rows.map((row, r) => {
        const total = row.reduce((sum, p) => sum + p.width / p.height, 0);
        return (
          <div className="pf-row" key={r}>
            {row.map((p) => {
              const ratio = p.width / p.height;
              const vw = Math.round((ratio / total) * 100);
              return (
                <figure key={p.src} style={{ flex: `${Math.round(ratio * 1000)} 1 ${Math.round(ratio * 205)}px` }}>
                  <button
                    type="button"
                    className="pf-photo"
                    style={{ aspectRatio: `${p.width} / ${p.height}` }}
                    onClick={() => setIndex(photos.indexOf(p))}
                    aria-label={`View larger: ${p.alt}`}
                  >
                    <Image
                      src={p.src}
                      width={p.width}
                      height={p.height}
                      alt={p.alt}
                      sizes={`(max-width: 760px) 100vw, (max-width: 1280px) ${vw}vw, ${Math.round((vw / 100) * 1216)}px`}
                    />
                  </button>
                  {p.caption && <figcaption>{p.caption}</figcaption>}
                </figure>
              );
            })}
          </div>
        );
      })}

      <dialog
        ref={dialog}
        className="pf-viewer"
        aria-label={`${title}, photo viewer`}
        onClose={() => {
          setIndex(null);
          window.dispatchEvent(new Event("viewer:close"));
        }}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <>
            <Image
              key={current.src}
              src={current.src}
              width={current.width}
              height={current.height}
              alt={current.alt}
              sizes="100vw"
              loading="eager"
            />
            <div className="pf-viewer-bar">
              <button type="button" className="pf-btn pf-ghost" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="pf-btn pf-ghost" onClick={() => step(1)}>Next</button>
              <button type="button" className="pf-btn" onClick={close}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
