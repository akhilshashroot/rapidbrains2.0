export default function ContentSectionSection() {
  return (
    <section className="content-section bp-engage">
      {" "}
      <div className="wrap bp-engage-grid">
        {" "}
        <form className="in-nl bp-nl" data-nl="">
          <div>
            <span className="sf-eyebrow">
              The Talent Brief
            </span>
            <b>
              Get articles like this every two weeks.
            </b>
            <small>
              Hiring, AI talent and compliance insights. No spam.
            </small>
          </div>
          <div className="in-nl-f">
            <input type="email" required placeholder="Work email" aria-label="Work email" />
            <button className="btn" type="submit">
              Subscribe
            </button>
          </div>
        </form>
        {" "}
        <details className="bp-comments">
          {" "}
          <summary>
            <b>
              Share your thoughts
            </b>
            <small>
              Comments are moderated. Your email won’t be published.
            </small>
          </summary>
          {" "}
          <form id="bpComment">
            <div className="bp-crow">
              <input required placeholder="Name *" aria-label="Name" />
              <input required type="email" placeholder="Email *" aria-label="Email" />
            </div>
            <textarea required placeholder="Your comment *" aria-label="Comment" />
            <button className="btn" type="submit">
              Post comment
            </button>
          </form>
          {" "}
        </details>
        {" "}
      </div>
      {" "}
    </section>
  );
}
