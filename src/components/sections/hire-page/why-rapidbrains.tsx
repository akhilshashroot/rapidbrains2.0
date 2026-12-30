import { Fragment } from "react";
import { Inline } from "@/lib/blog/inline";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { CallToAction, SectionHead } from "./fields";

export default function WhyRapidbrainsSection({ why }: { why: HireContent["why"] }) {
  const copy = filled(why.big_text, why.body);
  const card = filled(why.glance_label, why.glance, why.cta_label);
  return (
    <section className="rbh-sec" id="why-rapidbrains">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={why} />
        {" "}
        {copy || card ? (
          <div className="rbh-bento">
            {" "}
            {copy ? (
              <div className="rbh-tile rbh-tile--copy rbh-rv">
                {" "}
                {why.big_text ? (
                  <p className="rbh-big">
                    {why.big_text}
                  </p>
                ) : null}
                {" "}
                {why.body ? (
                  <p>
                    <Inline text={why.body} />
                  </p>
                ) : null}
                {" "}
              </div>
            ) : null}
            {" "}
            {card ? (
              <div className="rbh-tile rbh-tile--dark rbh-rv">
                {" "}
                {why.glance_label ? (
                  <span className="rbh-tlabel">
                    {why.glance_label}
                  </span>
                ) : null}
                {" "}
                {why.glance.length ? (
                  <ul className="rbh-glance">
                    {why.glance.map((g, i) => (
                      <Fragment key={i}>
                        {" "}
                        <li>
                          {g.label ? (
                            <span>
                              {g.label}
                            </span>
                          ) : null}
                          {g.value ? (
                            <b>
                              {g.value}
                            </b>
                          ) : null}
                        </li>
                      </Fragment>
                    ))}
                    {" "}
                  </ul>
                ) : null}
                {" "}
                <CallToAction label={why.cta_label} className="rbh-btn rbh-btn--light" />
                {" "}
              </div>
            ) : null}
            {" "}
          </div>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
