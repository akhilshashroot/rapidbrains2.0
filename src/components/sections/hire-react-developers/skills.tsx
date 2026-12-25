export default function SkillsSection() {
  return (
    <section className="rbh-sec" id="skills">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-head rbh-rv">
          {" "}
          <div>
            <span className="rbh-kicker">
              <i />
              SKILLS AND STACKS
            </span>
            <h2 className="rbh-h2">
              What our React.js developers
              <br />
              <span>
                work with every day.
              </span>
            </h2>
          </div>
          {" "}
          <p className="rbh-lede">
            {"Matched on the exact tools in your codebase, not just \"React.js\" on a CV."}
          </p>
          {" "}
        </div>
        {" "}
        <div className="rbh-skillgrid">
          {" "}
          <div className="rbh-skillbox rbh-rv">
            {" "}
            <h3>
              Core skills we test
            </h3>
            {" "}
            <dl style={{ margin: "0" }}>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  Core
                </dt>
                <dd>
                  <span>
                    React 19
                  </span>
                  <span>
                    Hooks
                  </span>
                  <span>
                    JSX
                  </span>
                  <span>
                    TypeScript
                  </span>
                  <span>
                    ES2024
                  </span>
                </dd>
              </div>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  Frameworks
                </dt>
                <dd>
                  <span>
                    Next.js
                  </span>
                  <span>
                    Remix
                  </span>
                  <span>
                    Vite
                  </span>
                  <span>
                    Gatsby
                  </span>
                </dd>
              </div>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  {"State & data"}
                </dt>
                <dd>
                  <span>
                    Redux Toolkit
                  </span>
                  <span>
                    Zustand
                  </span>
                  <span>
                    TanStack Query
                  </span>
                  <span>
                    GraphQL / Apollo
                  </span>
                  <span>
                    REST
                  </span>
                </dd>
              </div>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  Styling
                </dt>
                <dd>
                  <span>
                    Tailwind CSS
                  </span>
                  <span>
                    CSS Modules
                  </span>
                  <span>
                    styled-components
                  </span>
                  <span>
                    MUI
                  </span>
                  <span>
                    shadcn/ui
                  </span>
                </dd>
              </div>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  Testing
                </dt>
                <dd>
                  <span>
                    Jest
                  </span>
                  <span>
                    Vitest
                  </span>
                  <span>
                    React Testing Library
                  </span>
                  <span>
                    Playwright
                  </span>
                  <span>
                    Cypress
                  </span>
                </dd>
              </div>
              {" "}
              <div className="rbh-skrow">
                <dt>
                  Quality
                </dt>
                <dd>
                  <span>
                    Core Web Vitals
                  </span>
                  <span>
                    WCAG 2.2
                  </span>
                  <span>
                    Code splitting
                  </span>
                  <span>
                    CI/CD
                  </span>
                </dd>
              </div>
              {" "}
            </dl>
            {" "}
          </div>
          {" "}
          <div className="rbh-skillbox rbh-rv" style={{ background: "#fff", boxShadow: "inset 0 0 0 1px var(--line)" }}>
            {" "}
            <h3>
              What they build
            </h3>
            {" "}
            <div className="rbh-build">
              <span>
                SaaS products
              </span>
              <span>
                Admin dashboards
              </span>
              <span>
                E-commerce storefronts
              </span>
              <span>
                Fintech and trading UIs
              </span>
              <span>
                Healthcare portals
              </span>
              <span>
                Real-time chat
              </span>
              <span>
                Data visualisation
              </span>
              <span>
                PWAs
              </span>
              <span>
                Design systems
              </span>
              <span>
                AI product interfaces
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
