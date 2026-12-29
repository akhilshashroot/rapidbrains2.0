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
              {"AI specialists for "}
              <span>
                the problem you are solving.
              </span>
            </h1>
            {" "}
            <p className="hod-lede">
              Hire AI engineers who have shipped AI to production, not only built demos. Match on the use case, from RAG search and agents to vision and forecasting, plus domain evaluators for model training.
            </p>
            {" "}
          </div>
          {" "}
          <div className="dc-hero-vis">
            {" "}
            <div className="dc-hero-photo">
              <img src={"https://images.unsplash.com/photo-1581091215367-9b6c00b3035a?auto=format&fit=crop&w=1200&q=85"} alt="Engineer working on a laptop" fetchPriority="high" decoding="async" />
            </div>
            {" "}
            <div className="dc-hero-tag">
              <i />
              <div>
                <b>
                  Experts available now
                </b>
                <small>
                  With AI shipped to production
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
                <input id="dcSearch" type="search" placeholder="RAG, agents, computer vision…" autoComplete="off" />
              </div>
              {" "}
              <div className="dc-search-hints">
                <span>
                  Popular:
                </span>
                <button data-q="rag">
                  RAG
                </button>
                <button data-q="agents">
                  Agents
                </button>
                <button data-q="vision">
                  Vision
                </button>
                <button data-q="mlops">
                  MLOps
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
