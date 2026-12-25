export default function InplayerSection() {
  return (
    <div className="in-player" id="inPlayer" role="region" aria-label="Podcast player">
      <button className="in-pp" type="button" aria-label="Play or pause">
        <i />
      </button>
      <div className="in-p-t" />
      <div className="in-p-bar">
        <i />
      </div>
      <span className="in-p-time" />
      <button className="in-p-x" type="button" aria-label="Close player">
        ×
      </button>
    </div>
  );
}
