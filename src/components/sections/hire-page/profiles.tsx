/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { Fragment } from "react";
import { imageSrc } from "@/lib/paths";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { ContentTitle } from "./fields";

const countryKey = (country: string) => country.trim().toLowerCase().replace(/\s+/g, "-");

export default function ProfilesSection({ profiles }: { profiles: HireContent["profiles"] }) {
  const candidates = profiles.candidates.filter((c) => filled(c.name, c.title, c.photo.url, c.skills, c.rate));
  const types = profiles.types.filter((t) => t.key && t.label);
  // The country filter lists the countries of the profiles shown, A to Z.
  const countries = [...new Map(candidates.filter((c) => c.country).map((c) => [countryKey(c.country), c.country])).entries()]
    .sort((a, b) => a[1].localeCompare(b[1]));
  const head = filled(profiles.title, profiles.title_highlight, profiles.intro);
  const bigstat = filled(profiles.bigstat_value, profiles.bigstat_label);
  const slideEnd = filled(profiles.end_eyebrow, profiles.end_title, profiles.end_text, profiles.end_cta_label);
  const empty = filled(profiles.empty_before, profiles.empty_link_label, profiles.empty_after);
  return (
    <section className="content-section talent-section hod-talent" id="profiles">
      {" "}
      <div className="wrap">
        {" "}
        {head || bigstat ? (
          <div className="hod-talent-head">
            {" "}
            {head ? (
              <div>
                <ContentTitle title={profiles.title} highlight={profiles.title_highlight} separator="space" />
                {profiles.intro ? (
                  <p>
                    {profiles.intro}
                  </p>
                ) : null}
              </div>
            ) : null}
            {" "}
            {bigstat ? (
              <div className="hod-bigstat">
                {profiles.bigstat_value ? (
                  <strong>
                    {profiles.bigstat_value}
                  </strong>
                ) : null}
                {profiles.bigstat_label ? (
                  <span>
                    {profiles.bigstat_label}
                  </span>
                ) : null}
              </div>
            ) : null}
            {" "}
          </div>
        ) : null}
        {" "}
        {candidates.length ? (
          <>
            <div className="hod-talent-bar">
              {" "}
              <div className="rbh-filters">
                {" "}
                {types.length ? (
                  <div className="hod-chips" id="talentChips" role="group" aria-label="Engineer type">
                    <button type="button" className="on" data-f="all">
                      All
                    </button>
                    {types.map((t) => (
                      <button key={t.key} type="button" data-f={t.key}>
                        {t.label}
                      </button>
                    ))}
                  </div>
                ) : null}
                {" "}
                <div className="rbh-fsel">
                  {" "}
                  <select id="fLv" aria-label="Seniority">
                    <option value="all">{"Any level"}</option>
                    <option value="Lead">{"Lead"}</option>
                    <option value="Senior">{"Senior"}</option>
                    <option value="Mid-level">{"Mid-level"}</option>
                  </select>
                  {" "}
                  <select id="fCountry" aria-label="Country">
                    <option value="all">{"All countries"}</option>
                    {countries.map(([key, name]) => (
                      <option key={key} value={key}>{name}</option>
                    ))}
                  </select>
                  {" "}
                  <select id="fTz" aria-label="Time-zone overlap">
                    <option value="all">{"Any time zone"}</option>
                    <option value="eu">{"Germany / CET hours"}</option>
                    <option value="us">{"US hours"}</option>
                    <option value="apac">{"APAC hours"}</option>
                  </select>
                  {" "}
                  <select id="fEng" aria-label="Engagement">
                    <option value="all">{"Any engagement"}</option>
                    <option value="contract">{"Contract"}</option>
                    <option value="fulltime">{"Full-time"}</option>
                    <option value="parttime">{"Part-time"}</option>
                  </select>
                  {" "}
                  <button type="button" className="rbh-freset" id="fReset" hidden>
                    Reset
                  </button>
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              <div className="hod-slide-nav">
                <button type="button" id="tPrev" aria-label="Previous profiles">
                  ←
                </button>
                <button type="button" id="tNext" aria-label="Next profiles">
                  →
                </button>
              </div>
              {" "}
            </div>
            {" "}
            <p className="rbh-typenote" id="typeNote" />
            {" "}
            <div className="talent-grid hod-slider" id="talentGrid">
              {candidates.map((c, i) => {
                const place = [[c.city, c.country].filter(Boolean).join(", "), c.years, c.hours].filter(Boolean).join(" · ");
                return (
                  <Fragment key={i}>
                    {" "}
                    <article
                      className="talent-card dc-bcard"
                      data-type={c.types.join(" ")}
                      data-level={c.level}
                      data-country={countryKey(c.country)}
                      data-tz={c.time_zones.join(" ")}
                      data-eng={c.engagements.join(" ")}
                    >
                      {c.photo.url ? (
                        <div className="dc-b-ph">
                          <img src={imageSrc(c.photo.url)} alt={c.photo.alt} loading="lazy" decoding="async" />
                        </div>
                      ) : null}
                      <div className="dc-b-bd">
                        {filled(c.name, c.available_label) ? (
                          <div className="dc-b-top">
                            {c.name ? (
                              <b>
                                {c.name}
                              </b>
                            ) : null}
                            {c.available_label ? (
                              <span className="dc-b-dot">
                                {c.available_label}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                        {c.title ? (
                          <h3>
                            {c.title}
                          </h3>
                        ) : null}
                        {place ? (
                          <small>
                            {place}
                          </small>
                        ) : null}
                        {filled(profiles.vetted_label, c.tech_score, c.english, c.top) ? (
                          <div className="dc-b-vet" aria-label="Vetting results">
                            {profiles.vetted_label ? (
                              <span>
                                <i>
                                  ✓
                                </i>
                                {profiles.vetted_label}
                              </span>
                            ) : null}
                            {c.tech_score ? (
                              <span>
                                {profiles.score_label ? `${profiles.score_label} ` : null}
                                <b>
                                  {c.tech_score}
                                </b>
                              </span>
                            ) : null}
                            {c.english ? (
                              <span>
                                {profiles.english_label ? `${profiles.english_label} ` : null}
                                <b>
                                  {c.english}
                                </b>
                              </span>
                            ) : null}
                            {c.top ? (
                              <span className="dc-b-top3">
                                {c.top}
                              </span>
                            ) : null}
                          </div>
                        ) : null}
                        {c.skills.length ? (
                          <div className="skill-tags">
                            {c.skills.map((s, j) => (
                              <span key={j}>
                                {s}
                              </span>
                            ))}
                          </div>
                        ) : null}
                        <div className="dc-b-ft">
                          {c.rate ? (
                            <div>
                              <strong>
                                {c.rate}
                              </strong>
                              <small>
                                /hr
                              </small>
                            </div>
                          ) : null}
                          {profiles.view_label ? (
                            <a href="#callback">
                              {profiles.view_label}
                            </a>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  </Fragment>
                );
              })}
              {" "}
              {slideEnd ? (
                <div className="hod-slide-end">
                  {profiles.end_eyebrow ? (
                    <span>
                      {profiles.end_eyebrow}
                    </span>
                  ) : null}
                  {profiles.end_title ? (
                    <h3>
                      {profiles.end_title}
                    </h3>
                  ) : null}
                  {profiles.end_text ? (
                    <p>
                      {profiles.end_text}
                    </p>
                  ) : null}
                  {profiles.end_cta_label ? (
                    <a className="btn" href="#callback">
                      {profiles.end_cta_label}
                    </a>
                  ) : null}
                </div>
              ) : null}
              {" "}
            </div>
            {" "}
            {empty ? (
              <div className="rbh-empty" id="talentEmpty" hidden>
                {profiles.empty_link_label ? `${profiles.empty_before} ` : profiles.empty_before}
                {profiles.empty_link_label ? (
                  <a href="#callback">
                    {profiles.empty_link_label}
                  </a>
                ) : null}
                {profiles.empty_after ? ` ${profiles.empty_after}` : null}
              </div>
            ) : null}
            {" "}
          </>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
