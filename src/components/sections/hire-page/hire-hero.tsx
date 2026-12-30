/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { href, imageSrc } from "@/lib/paths";
import { pageLink } from "@/lib/hire/links";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";

export default function HireHeroSection({ hero }: { hero: HireContent["hero"] }) {
  const crumbs = filled(hero.breadcrumb_parent_label, hero.breadcrumb_label);
  const lead = filled(hero.lens_lead_text, hero.lens_email_placeholder, hero.lens_lead_button, hero.lens_lead_success);
  // The search card runs on public/js/hire-page.js, which needs the search box: without it the
  // card (and the id the script looks for) is left out, and the image stands on its own.
  const search = Boolean(hero.lens_placeholder);
  return (
    <section className="rb-hg rb-hg-none rbh-hero" id="hire-hero">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <div className="rbh-hero-grid">
          {" "}
          <div>
            {" "}
            {crumbs ? (
              <nav className="rbh-crumb" aria-label="Breadcrumb">
                <a href={href("/")}>
                  Home
                </a>
                {hero.breadcrumb_parent_label ? (
                  <>
                    <span>
                      /
                    </span>
                    <a href={pageLink(hero.breadcrumb_parent_url)}>
                      {hero.breadcrumb_parent_label}
                    </a>
                  </>
                ) : null}
                {hero.breadcrumb_label ? (
                  <>
                    <span>
                      /
                    </span>
                    <b>
                      {hero.breadcrumb_label}
                    </b>
                  </>
                ) : null}
              </nav>
            ) : null}
            {" "}
            {filled(hero.title, hero.title_highlight) ? (
              <h1 className="rbh-h1">
                {hero.title}
                {hero.title_highlight ? (
                  <>
                    <br />
                    <span>
                      {hero.title_highlight}
                    </span>
                  </>
                ) : null}
              </h1>
            ) : null}
            {" "}
            {hero.intro ? (
              <p className="rbh-hero-copy">
                {hero.intro}
              </p>
            ) : null}
            {" "}
            {hero.cta_label ? (
              <div className="rbh-hero-cta">
                <a className="rbh-btn" href="#callback">
                  {hero.cta_label}
                </a>
              </div>
            ) : null}
            {" "}
          </div>
          {" "}
          {search || hero.image.url ? (
            <div className="rbh-lens" {...(search ? { id: "lens" } : {})}>
              {" "}
              {hero.image.url ? (
                <img className="rbh-lens-bg" src={imageSrc(hero.image.url)} alt={hero.image.alt} fetchPriority="high" decoding="async" />
              ) : null}
              {" "}
              {search ? (
                <div className="rbh-lens-card">
                  {" "}
                  {hero.lens_title ? (
                    <div className="rbh-lens-t">
                      <span>
                        ✦
                      </span>
                      {hero.lens_title}
                    </div>
                  ) : null}
                  {" "}
                  <form className="rbh-lens-q" id="lensForm">
                    <input id="lensQ" type="text" placeholder={hero.lens_placeholder} aria-label={hero.lens_aria_label || hero.lens_placeholder} autoComplete="off" />
                    <button type="submit" aria-label="Search talent">
                      ↑
                    </button>
                  </form>
                  {" "}
                  {hero.suggestions.length ? (
                    <div className="rbh-lens-sug" id="lensSug">
                      <span>
                        Try:
                      </span>
                      {hero.suggestions.map((s, i) => (
                        <button key={i} type="button" data-q={s.query}>
                          {s.label}
                        </button>
                      ))}
                    </div>
                  ) : null}
                  {" "}
                  <div className="rbh-lens-load">
                    <i />
                    <span>
                      {hero.lens_loading}
                    </span>
                  </div>
                  {" "}
                  <div className="rbh-lens-res">
                    {" "}
                    {filled(hero.lens_result_title, hero.lens_edit_label) ? (
                      <div className="rbh-lens-head">
                        {hero.lens_result_title ? (
                          <b>
                            {hero.lens_result_title}
                          </b>
                        ) : null}
                        {hero.lens_edit_label ? (
                          <a href="#" id="lensEdit">
                            {hero.lens_edit_label}
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                    {" "}
                    <div id="lensList" />
                    {" "}
                    {lead ? (
                      <form className="rbh-lens-lead" id="lensLead" noValidate>
                        {" "}
                        {hero.lens_lead_text ? (
                          <p>
                            {hero.lens_lead_text}
                          </p>
                        ) : null}
                        {" "}
                        <div className="rbh-lens-f">
                          <input type="email" placeholder={hero.lens_email_placeholder} aria-label={hero.lens_email_placeholder || "Work email"} />
                          <button type="submit">
                            {hero.lens_lead_button}
                          </button>
                        </div>
                        {" "}
                        <p className="rbh-lens-ok">
                          {hero.lens_lead_success}
                        </p>
                        {" "}
                      </form>
                    ) : null}
                    {" "}
                  </div>
                  {" "}
                </div>
              ) : null}
              {" "}
            </div>
          ) : null}
          {" "}
        </div>
        {" "}
      </div>
      {" "}
      {hero.stats.length ? (
        <div className="rbh-statband">
          <div className="hero-stats">
            <div className="hero-stats-row">
              {hero.stats.map((s, i) => (
                <div key={i} className="hero-stat">
                  {filled(s.prefix, s.value, s.suffix) ? (
                    <strong>
                      {s.prefix ? (
                        <span style={{ fontSize: "12px", fontWeight: "500", letterSpacing: "0", marginRight: "6px", whiteSpace: "nowrap" }}>
                          {s.prefix}
                        </span>
                      ) : null}
                      {s.value}
                      {s.suffix ? (
                        <small>
                          {s.suffix}
                        </small>
                      ) : null}
                    </strong>
                  ) : null}
                  {s.label ? (
                    <span>
                      {s.label}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      {" "}
    </section>
  );
}
