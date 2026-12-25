export default function SectionBlockSection() {
  return (
    <section style={{ paddingTop: "0" }}>
      <div className="wrap">
        <div className="kpi2">
          <div>
            <span className="ki">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.5" />
                <path d="M12 7.5V12l3 2" />
              </svg>
            </span>
            <strong>
              Days
            </strong>
            <b>
              Time to deploy
            </b>
            <span>
              Instead of 4–6 month hiring cycles
            </span>
          </div>
          <div>
            <span className="ki">
              <svg viewBox="0 0 24 24">
                <rect x="4" y="4" width="7" height="7" rx="2" />
                <rect x="13" y="4" width="7" height="7" rx="2" />
                <rect x="4" y="13" width="7" height="7" rx="2" />
                <rect x="13" y="13" width="7" height="7" rx="2" />
              </svg>
            </span>
            <strong>
              4
            </strong>
            <b>
              Capability pillars
            </b>
            <span>
              Staffed in parallel
            </span>
          </div>
          <div>
            <span className="ki">
              <svg viewBox="0 0 24 24">
                <path d="M12 3.5l7 3v5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9v-5z" />
                <path d="M9 12l2.2 2.2L15.5 10" />
              </svg>
            </span>
            <strong>
              EU
            </strong>
            <b>
              Data residency
            </b>
            <span>
              GDPR alignment maintained
            </span>
          </div>
          <div>
            <span className="ki">
              <svg viewBox="0 0 24 24">
                <path d="M5 17l5-5 3 3 6-7" />
                <path d="M14 8h5v5" />
              </svg>
            </span>
            <strong>
              PoC → Prod
            </strong>
            <b>
              AI in production
            </b>
            <span>
              Models moved into governed deployment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
