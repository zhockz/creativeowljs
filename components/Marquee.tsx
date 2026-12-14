const ITEMS = ["Photography", "Videography", "Web Design", "Web Development", "Brand Visuals", "Event Coverage"];

export default function Marquee() {
  // The list is rendered twice so the strip loops seamlessly.
  return (
    <div style={{ overflow: "hidden", padding: "30px 0" }}>
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {[...ITEMS, ...ITEMS].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}
