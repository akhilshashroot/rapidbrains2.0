import { Fragment } from "react";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { CallToAction, Kicker, Title } from "./fields";

const n2 = (i: number) => String(i + 1).padStart(2, "0");

export default function HowSection({ how }: { how: HireContent["how"] }) {
  const steps = how.steps.filter((s) => filled(s.when, s.title, s.text, s.chips));
  const intro = filled(how.kicker, how.title, how.title_highlight, how.lede, how.cta_label);
  return (
    <section className="rbh-sec" id="how">
      {" "}
      <div className="rbh-wrap rbh-split">
        {" "}
        {intro ? (
          <div className="rbh-sticky rbh-rv">
            {" "}
            <Kicker text={how.kicker} />
            {" "}
            <Title title={how.title} highlight={how.title_highlight} />
            {" "}
            {how.lede ? (
              <p className="rbh-lede">
                {how.lede}
              </p>
            ) : null}
            {" "}
            <CallToAction label={how.cta_label} />
            {" "}
          </div>
        ) : null}
        {" "}
        {steps.length ? (
          <ol className="rbh-tl">
            {steps.map((step, i) => (
              <Fragment key={i}>
                {" "}
                <li className="rbh-rv">
                  <span className="rbh-tl-n">
                    {n2(i)}
                  </span>
                  <div className="rbh-tl-card">
                    {step.when ? (
                      <span className="rbh-when">
                        {step.when}
                      </span>
                    ) : null}
                    {step.title ? (
                      <h3>
                        {step.title}
                      </h3>
                    ) : null}
                    {step.text ? (
                      <p>
                        {step.text}
                      </p>
                    ) : null}
                    {step.chips.length ? (
                      <div className="rbh-chips">
                        {step.chips.map((chip, j) => (
                          <span key={j} className="rbh-chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </li>
              </Fragment>
            ))}
            {" "}
          </ol>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
