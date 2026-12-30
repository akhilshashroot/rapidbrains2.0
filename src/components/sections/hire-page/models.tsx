/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { Fragment } from "react";
import { imageSrc } from "@/lib/paths";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { CallToAction, SectionHead } from "./fields";

export default function ModelsSection({ models }: { models: HireContent["models"] }) {
  const items = models.items.filter((m) => filled(m.image.url, m.tag, m.title, m.text, m.bullets));
  const foot = filled(models.foot_lead, models.foot_text, models.foot_cta_label);
  return (
    <section className="rbh-sec rbh-sec--soft" id="models">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={models} />
        {" "}
        {items.length ? (
          <div className="rbh-accord rbh-rv" id="modelAccord">
            {items.map((m, i) => (
              <Fragment key={i}>
                {" "}
                <button type="button" className={i === 0 ? "rbh-acc on" : "rbh-acc"} aria-expanded={i === 0 ? "true" : "false"}>
                  {m.image.url ? (
                    <img src={imageSrc(m.image.url)} alt={m.image.alt} loading="lazy" decoding="async" />
                  ) : null}
                  <div className="rbh-acc-in">
                    {m.tag ? (
                      <span className="rbh-acc-tag">
                        {m.tag}
                      </span>
                    ) : null}
                    {m.title ? (
                      <h3>
                        {m.title}
                      </h3>
                    ) : null}
                    {filled(m.text, m.bullets) ? (
                      <div className="rbh-acc-more">
                        {m.text ? (
                          <p>
                            {m.text}
                          </p>
                        ) : null}
                        {m.bullets.length ? (
                          <ul>
                            {m.bullets.map((b, j) => (
                              <li key={j}>
                                {b}
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </button>
              </Fragment>
            ))}
            {" "}
          </div>
        ) : null}
        {" "}
        {foot ? (
          <div className="rbh-models-foot rbh-rv">
            {filled(models.foot_lead, models.foot_text) ? (
              <span>
                {models.foot_lead ? (
                  <b>
                    {models.foot_lead}
                  </b>
                ) : null}
                {models.foot_text ? (models.foot_lead ? ` ${models.foot_text}` : models.foot_text) : null}
              </span>
            ) : null}
            <CallToAction label={models.foot_cta_label} className="rbh-btn rbh-btn--sm" />
          </div>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
