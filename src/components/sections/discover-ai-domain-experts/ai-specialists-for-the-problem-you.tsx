/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href } from "@/lib/paths";

export default function AiSpecialistsForTheProblemYouSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero dc-hero">
      {" "}
      <div className="wrap">
        {" "}
        <nav className="hod-crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          <span>
            /
          </span>
          <a href={href("/discover/technology/")}>
            Discover
          </a>
          <span>
            /
          </span>
          <b>
            Browse AI Domain Experts
          </b>
        </nav>
        {" "}
        <div className="dc-hero-grid">
          {" "}
          <div>
            {" "}
            <h1>
              {"Domain experts "}
              <span>
                to train and test your AI.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Doctors, lawyers, finance professionals, engineers and scientists who write, review and grade AI training data. Vetted in their field, trained on your guidelines, paid by the hour or by the task.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={"https://images.unsplash.com/photo-1581091215367-9b6c00b3035a?auto=format&fit=crop&w=1200&q=85"} alt="Domain expert reviewing AI output on a laptop" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Experts available now
                </b>
                <small>
                  Credentials verified
                </small>
              </div>
            </div>
            {" "}
            <div className="dc-search-box">
              {" "}
              <label htmlFor="dcSearch">
                LENS AI
              </label>
              {" "}
              <div className="dc-search">
                <span aria-hidden="true">
                  ⌕
                </span>
                <input id="dcSearch" type="search" placeholder="Medicine, law, finance, coding…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="medicine">
                  Medicine
                </button>
                <button data-q="law">
                  Law
                </button>
                <button data-q="finance">
                  Finance
                </button>
                <button data-q="coding">
                  Coding
                </button>
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
