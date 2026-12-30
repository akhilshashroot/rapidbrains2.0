import { Fragment } from "react";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { SectionHead } from "./fields";

export default function SkillsSection({ skills }: { skills: HireContent["skills"] }) {
  const groups = skills.groups.filter((g) => filled(g.label, g.items));
  const core = filled(skills.core_title, groups);
  const build = filled(skills.build_title, skills.build);
  return (
    <section className="rbh-sec" id="skills">
      {" "}
      <div className="rbh-wrap">
        {" "}
        <SectionHead heading={skills} />
        {" "}
        {core || build ? (
          <div className="rbh-skillgrid">
            {" "}
            {core ? (
              <div className="rbh-skillbox rbh-rv">
                {" "}
                {skills.core_title ? (
                  <h3>
                    {skills.core_title}
                  </h3>
                ) : null}
                {" "}
                {groups.length ? (
                  <dl style={{ margin: "0" }}>
                    {groups.map((g, i) => (
                      <Fragment key={i}>
                        {" "}
                        <div className="rbh-skrow">
                          {g.label ? (
                            <dt>
                              {g.label}
                            </dt>
                          ) : null}
                          {g.items.length ? (
                            <dd>
                              {g.items.map((item, j) => (
                                <span key={j}>
                                  {item}
                                </span>
                              ))}
                            </dd>
                          ) : null}
                        </div>
                      </Fragment>
                    ))}
                    {" "}
                  </dl>
                ) : null}
                {" "}
              </div>
            ) : null}
            {" "}
            {build ? (
              <div className="rbh-skillbox rbh-rv" style={{ background: "#fff", boxShadow: "inset 0 0 0 1px var(--line)" }}>
                {" "}
                {skills.build_title ? (
                  <h3>
                    {skills.build_title}
                  </h3>
                ) : null}
                {" "}
                {skills.build.length ? (
                  <div className="rbh-build">
                    {skills.build.map((item, i) => (
                      <span key={i}>
                        {item}
                      </span>
                    ))}
                  </div>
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
