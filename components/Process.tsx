const STEPS = [
  { title: "Discover", text: "We learn about your brand, goals and audience, then agree on scope and budget." },
  { title: "Plan", text: "Moodboards, shot lists, scripts or wireframes, so the vision is clear before we start." },
  { title: "Create", text: "We shoot, edit, design and build, sharing progress with you along the way." },
  { title: "Deliver", text: "Final files and a live website, polished and on time, plus support afterwards." },
];

export default function Process() {
  return (
    <section className="process" id="process">
      <div className="wrap">
        <div className="rv">
          <span className="eyebrow">How we work</span>
          <h2>From idea to <span className="red">impact</span>.</h2>
          <p className="lead">A simple, transparent process so you always know what&apos;s happening and what&apos;s next.</p>
        </div>
        <div className="steps" id="steps">
          <div className="prog" />
          {STEPS.map((s, i) => (
            <div className={`step rv${i ? ` d${i}` : ""}`} key={s.title}>
              <div className="dot">{String(i + 1).padStart(2, "0")}</div>
              <h4>{s.title}</h4>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
