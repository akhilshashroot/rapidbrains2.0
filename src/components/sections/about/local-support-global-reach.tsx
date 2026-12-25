/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
export default function LocalSupportGlobalReachSection() {
  return (
    <section className="content-section ab-offices">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <span className="eyebrow-small">
              WHERE WE ARE
            </span>
            <h2>
              {"Local support, "}
              <span className="muted-word">
                global reach.
              </span>
            </h2>
          </div>
          <p>
            {"Talk to us in your time zone, or write to "}
            <a className="hod-link" href="mailto:contact@rapidbrains.com">
              contact@rapidbrains.com
            </a>
            .
          </p>
        </div>
        {" "}
        <div className="ab-off-grid">
          {" "}
          <a className="ab-off" href="tel:+13025502343">
            <img src={"https://images.unsplash.com/photo-1691257354011-af61f456ee63?auto=format&fit=crop&w=800&h=900&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <small>
                United States
              </small>
              <b>
                Lewes, Delaware
              </b>
              <span>
                +1 (302) 550 2343
              </span>
            </div>
          </a>
          {" "}
          <a className="ab-off" href="tel:+442039121210">
            <img src={"https://images.unsplash.com/photo-1549483249-f0b359d1e289?auto=format&fit=crop&w=800&h=900&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <small>
                United Kingdom
              </small>
              <b>
                <mark className="ph" title="Confirm before launch">
                  London
                </mark>
              </b>
              <span>
                +44 (203) 912 1210
              </span>
            </div>
          </a>
          {" "}
          <a className="ab-off" href="tel:+914844041616">
            <img src={"https://images.unsplash.com/photo-1590123732197-e7079d2ceb89?auto=format&fit=crop&w=800&h=900&q=85"} alt="" data-rb-onerror="this.remove()" decoding="async" />
            <div>
              <small>
                India
              </small>
              <b>
                <mark className="ph" title="Confirm before launch">
                  Kochi, Kerala
                </mark>
              </b>
              <span>
                +91 (484) 404 1616
              </span>
            </div>
          </a>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
