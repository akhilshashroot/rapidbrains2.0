import { Fragment } from "react";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { BigNumber, CallToAction, SectionHead } from "./fields";

export default function GermanySection({ germany }: { germany: HireContent["germany"] }) {
  const items = germany.items.filter((i) => filled(i.title, i.text));
  const card = filled(germany.card_label, items, germany.cta_label);
  return (
    <section className="rbh-sec rbh-sec--soft" id="germany">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={germany} />
        {" "}
        <BigNumber value={germany.bignum_value} suffix={germany.bignum_suffix} text={germany.bignum_text} />
        {" "}
        {card ? (
          <div className="rbh-de">
            {" "}
            <div className="rbh-de-card rbh-rv">
              {" "}
              {germany.card_label ? (
                <span className="rbh-tlabel">
                  {germany.card_label}
                </span>
              ) : null}
              {" "}
              {items.length ? (
                <ul className="rbh-de-list">
                  {items.map((item, i) => (
                    <Fragment key={i}>
                      {" "}
                      <li>
                        {item.title ? (
                          <b>
                            {item.title}
                          </b>
                        ) : null}
                        {item.text ? (
                          <span>
                            {item.text}
                          </span>
                        ) : null}
                      </li>
                    </Fragment>
                  ))}
                  {" "}
                </ul>
              ) : null}
              {" "}
              <CallToAction label={germany.cta_label} />
              {" "}
            </div>
            {" "}
          </div>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
