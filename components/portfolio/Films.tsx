import Image from "next/image";
import type { Film } from "@/lib/work";

export default function Films({ films }: { films: Film[] }) {
  return (
    <div className="pf-films">
      {films.map((f) => (
        <a key={f.href} className="pf-film" href={f.href} target="_blank" rel="noopener">
          <span className="pf-cover">
            <Image
              src={f.cover.src}
              width={f.cover.width}
              height={f.cover.height}
              alt={f.cover.alt}
              sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px"
            />
            <svg width="48" height="48" viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="28" fill="#e5202e" />
              <path d="M22 17 L41 28 L22 39 Z" fill="#fff" />
            </svg>
          </span>
          <span className="pf-film-text">
            <strong>{f.title}</strong>
          </span>
        </a>
      ))}
    </div>
  );
}
