export default function LibrarySection() {
  return (
    <section className="content-section in-main" id="library">
      {" "}
      <div className="wrap in-layout in-h">
        {" "}
        <aside className="in-side" aria-label="Filter insights">
          {" "}
          <div className="in-side-in">
            {" "}
            <span className="in-side-h">
              Content type
            </span>
            {" "}
            <nav className="in-side-nav" id="inSide" role="tablist" aria-label="Insight types">
              <span className="in-hind" id="inHInd" />
            </nav>
            {" "}
            <form className="in-side-nl" data-nl="">
              <b>
                The Talent Brief
              </b>
              <small>
                Hiring insights every two weeks.
              </small>
              <input type="email" required placeholder="Work email" aria-label="Work email" />
              <button className="btn" type="submit">
                Subscribe
              </button>
            </form>
            {" "}
          </div>
          {" "}
        </aside>
        {" "}
        <div className="in-content">
          <div id="inPanel" role="tabpanel" aria-live="polite" />
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
