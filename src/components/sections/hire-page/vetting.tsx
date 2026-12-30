/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { Fragment } from "react";
import { imageSrc } from "@/lib/paths";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { BigNumber, Kicker, SectionHead } from "./fields";

const n2 = (i: number) => String(i + 1).padStart(2, "0");

export default function VettingSection({ vetting }: { vetting: HireContent["vetting"] }) {
  const stages = vetting.stages.filter((s) => filled(s.title, s.text, s.tag));
  const card = filled(
    vetting.card_image.url, vetting.card_kicker, vetting.card_title, vetting.card_title_line2, vetting.card_text,
  );
  return (
    <section className="rbh-sec" id="vetting">
      {" "}
      <div className="rbh-glow" />
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={vetting} />
        {" "}
        <BigNumber value={vetting.bignum_value} suffix={vetting.bignum_suffix} text={vetting.bignum_text} space=" " />
        {" "}
        {stages.length || card ? (
          <div className="rbh-vet">
            {" "}
            {stages.length ? (
              <div className="rbh-funnel">
                {stages.map((stage, i) => (
                  <Fragment key={i}>
                    {" "}
                    <div className="rbh-stage rbh-rv">
                      <span className="rbh-stage-n">
                        {n2(i)}
                      </span>
                      <div>
                        {stage.title ? (
                          <h3>
                            {stage.title}
                          </h3>
                        ) : null}
                        {stage.text ? (
                          <p>
                            {stage.text}
                          </p>
                        ) : null}
                      </div>
                      {stage.tag ? (
                        <em>
                          {stage.tag}
                        </em>
                      ) : null}
                    </div>
                  </Fragment>
                ))}
                {" "}
              </div>
            ) : null}
            {" "}
            {card ? (
              <div className="rbh-vetcard rbh-rv">
                {" "}
                {vetting.card_image.url ? (
                  <img src={imageSrc(vetting.card_image.url)} alt={vetting.card_image.alt} loading="lazy" decoding="async" />
                ) : null}
                {" "}
                <Kicker text={vetting.card_kicker} style={{ color: "#e0e0e4" }} />
                {" "}
                {filled(vetting.card_title, vetting.card_title_line2) ? (
                  <h3>
                    {vetting.card_title}
                    {vetting.card_title_line2 ? (
                      <>
                        <br />
                        {vetting.card_title_line2}
                      </>
                    ) : null}
                  </h3>
                ) : null}
                {" "}
                {vetting.card_text ? (
                  <p>
                    {vetting.card_text}
                  </p>
                ) : null}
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
