import OwlMark from "./OwlMark";

const links = [
  { href: "#photo", label: "Photo" },
  { href: "#video", label: "Video" },
  { href: "#web", label: "Web design" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="pf-header">
      <div className="pf-wrap pf-header-row">
        <a className="pf-brand" href="/" aria-label="Creative Owl home">
          <OwlMark />
          <span>
            Creative <b>Owl</b>
          </span>
        </a>
        <nav aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
