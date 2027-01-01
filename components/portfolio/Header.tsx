import NavOwl from "../NavOwl";
import PageNav from "../PageNav";

const links = [
  { href: "#photo", label: "Photo" },
  { href: "#video", label: "Video" },
  { href: "#web", label: "Web design" },
  { href: "/packages", label: "Packages" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="pf-header">
      <div className="pf-wrap pf-header-row">
        <a className="pf-brand" href="/" aria-label="Creative Owl home">
          <NavOwl />
          <span>
            Creative <b>Owl</b>
          </span>
        </a>
        <PageNav links={links} label="Main" />
      </div>
    </header>
  );
}
