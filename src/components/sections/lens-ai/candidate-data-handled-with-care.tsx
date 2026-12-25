export default function CandidateDataHandledWithCareSection() {
  return (
    <section className="content-section lx-sec">
      {" "}
      <div className="wrap">
        {" "}
        <div className="tx">
          {" "}
          <div className="tx-l">
            {" "}
            <span className="sf-eyebrow">
              Responsible by design
            </span>
            {" "}
            <h2>
              {"Candidate data, "}
              <span className="muted-word">
                handled with care.
              </span>
            </h2>
            {" "}
            <p>
              Lens runs in our own data centre next to Rapid Hire. Every request is checked, and people stay in charge of every decision.
            </p>
            {" "}
            <div className="tx-shield" aria-hidden="true">
              <svg viewBox="0 0 120 140">
                <defs>
                  <linearGradient id="txg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#ffc6d9" />
                    <stop offset="1" stopColor="#c9c4ff" />
                  </linearGradient>
                </defs>
                <path d="M60 6l48 18v40c0 32-21 58-48 70C33 122 12 96 12 64V24z" fill="url(#txg)" />
                <path d="M60 20l34 13v31c0 23-14 42-34 52-20-10-34-29-34-52V33z" fill="#fff" opacity=".7" />
                <path d="M44 70l11 11 22-24" fill="none" stroke="#111114" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            {" "}
          </div>
          {" "}
          <div className="tx-grid">
            {" "}
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              <b>
                Access controlled
              </b>
              <span>
                Role-based permissions and signed tokens on every request.
              </span>
            </div>
            {" "}
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="8" cy="15" r="4" />
                <path d="M11 12l8-8M16 7l2 2M14 9l2 2" />
              </svg>
              <b>
                Encrypted credentials
              </b>
              <span>
                Connected inbox credentials are encrypted before they are stored.
              </span>
            </div>
            {" "}
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <b>
                Read-only AI queries
              </b>
              <span>
                AI-generated searches are checked and can never change data.
              </span>
            </div>
            {" "}
            <div>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h9l3 3v15H6z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
              <b>
                Covered by agreements
              </b>
              <span>
                Third-party AI processing under data processing agreements. [confirm]
              </span>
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
