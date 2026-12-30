const CLIENTS = ["◈ Northstar", "⌘ orbit", "◉ Vertex", "✳ Forma", "△ Aster", "◇ Lumen"];

/** The scrolling strip of client names: the same on every hire page. */
export default function ClientLogosSection() {
  return (
    <section className="rbh-logos" aria-label="Client logos">
      <div className="rbh-marquee" aria-hidden="true">
        {/* The list repeats once so it can scroll without a gap. */}
        {[...CLIENTS, ...CLIENTS].map((name, i) => (
          <span key={i}>{name}</span>
        ))}
      </div>
    </section>
  );
}
