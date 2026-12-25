/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function AlertsSection() {
  return (
    <section className="jb-alert" id="alerts">
      {" "}
      <div className="wrap">
        {" "}
        <div className="jb-alert-box">
          {" "}
          <img className="jb-alert-bg" src={"https://images.unsplash.com/photo-1712904116052-83027d283496?auto=format&fit=crop&w=1800&q=80"} alt="" loading="lazy" data-rb-onerror="this.remove()" decoding="async" />
          {" "}
          <div>
            <span className="eyebrow-small">
              JOB ALERTS
            </span>
            <h2>
              {"Don’t see the right role? "}
              <span>
                We’ll find you.
              </span>
            </h2>
            <p>
              Many roles are filled from our network before they are posted. Set an alert or create your profile to be matched first.
            </p>
          </div>
          {" "}
          <form className="jb-alert-form" id="jbAlertForm">
            <input type="email" required placeholder="Your email" aria-label="Email" />
            <select aria-label="Skill">
              <option>{"Any skill"}</option>
              <option>{"Frontend"}</option>
              <option>{"Backend"}</option>
              <option>{"Mobile"}</option>
              <option>{"Data & AI"}</option>
              <option>{"Cloud & DevOps"}</option>
              <option>{"QA"}</option>
            </select>
            <button className="btn" type="submit">
              Get job alerts
            </button>
            <a className="hod-link" href={"#"}>
              Or create your profile
            </a>
          </form>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
