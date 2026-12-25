/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function FromApplicationToYourFirstProjectSection() {
  return (
    <section className="rb-hg rb-hg-none hw-hero">
      {" "}
      <div className="wrap hw-hero-grid">
        {" "}
        <div>
          {" "}
          <nav className="hod-crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>
              Home
            </a>
            <span>
              /
            </span>
            <a href="#">
              Candidates
            </a>
            <span>
              /
            </span>
            <b>
              How It Works
            </b>
          </nav>
          {" "}
          <h1>
            {"From application "}
            <span>
              to your first project.
            </span>
          </h1>
          {" "}
          <p className="hw-lede">
            One simple process for every role. Apply once, get vetted once, and we match you to remote roles with teams worldwide. Most candidates meet their first client within 2–3 weeks.
          </p>
          {" "}
          <div className="hw-ctas">
            <a className="btn" href={"#"}>
              Start your application
            </a>
            <a className="hod-link" href="#vetting">
              What vetting involves
            </a>
          </div>
          {" "}
        </div>
        {" "}
        <div className="hw-collage" aria-hidden="true">
          {" "}
          <div className="hw-map">
            {" "}
            <svg className="hw-arcs" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M21 62 Q30 20 45 30" />
              <path d="M62 16 Q52 14 45 30" />
              <path d="M71 54 Q60 25 45 30" />
              <path d="M87 44 Q70 15 45 30" />
              <path d="M48 58 Q44 42 45 30" />
            </svg>
            {" "}
            <span className="hw-client" style={{ left: "45%", top: "30%" }}>
              <i />
              <small>
                Client · Berlin
              </small>
            </span>
            {" "}
            <span className="hw-pin" style={{ left: "18%", top: "62%" }}>
              <img src={"https://images.unsplash.com/photo-1794077980412-71919aebfe15?auto=format&fit=crop&crop=faces&w=200&h=200&q=75"} alt="" data-rb-onerror="this.remove()" fetchPriority="high" decoding="async" />
              <small>
                São Paulo
              </small>
            </span>
            <span className="hw-pin" style={{ left: "62%", top: "16%" }}>
              <img src={"https://images.unsplash.com/photo-1589729132389-8f0e0b55b91e?auto=format&fit=crop&crop=faces&w=200&h=200&q=75"} alt="" data-rb-onerror="this.remove()" decoding="async" />
              <small>
                Kraków
              </small>
            </span>
            <span className="hw-pin" style={{ left: "70%", top: "54%" }}>
              <img src={"https://images.unsplash.com/photo-1730458001174-37727302f4a1?auto=format&fit=crop&crop=faces&w=200&h=200&q=75"} alt="" data-rb-onerror="this.remove()" decoding="async" />
              <small>
                Bengaluru
              </small>
            </span>
            <span className="hw-pin" style={{ left: "86%", top: "44%" }}>
              <img src={"https://images.unsplash.com/photo-1581065178047-8ee15951ede6?auto=format&fit=crop&crop=faces&w=200&h=200&q=75"} alt="" data-rb-onerror="this.remove()" decoding="async" />
              <small>
                Manila
              </small>
            </span>
            <span className="hw-pin" style={{ left: "47%", top: "58%" }}>
              <img src={"https://images.unsplash.com/photo-1595211877493-41a4e5f236b3?auto=format&fit=crop&crop=faces&w=200&h=200&q=75"} alt="" data-rb-onerror="this.remove()" decoding="async" />
              <small>
                Lagos
              </small>
            </span>
            {" "}
          </div>
          {" "}
          <div className="hw-job">
            <div className="hw-job-top">
              <span className="hw-job-mono">
                DE
              </span>
              <div>
                <b>
                  Senior DevOps Engineer
                </b>
                <small>
                  Series B fintech · Berlin
                </small>
              </div>
            </div>
            <div className="hw-job-tags">
              <span>
                Kubernetes
              </span>
              <span>
                Terraform
              </span>
              <span>
                Contract
              </span>
            </div>
            <div className="hw-job-foot">
              <b>
                $24–31/hr
              </b>
              <i>
                Matched ✓
              </i>
            </div>
          </div>
          {" "}
          <div className="hw-badge">
            <b>
              500k+
            </b>
            <span>
              vetted talent
              <br />
              in 85+ countries
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
