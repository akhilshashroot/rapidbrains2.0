import { Fragment, type CSSProperties } from "react";
import { filled } from "@/lib/hire/sections";
import type { HireContent } from "@/lib/hire/types";
import { ContentTitle } from "./fields";

export default function ComparisonSection({ comparison }: { comparison: HireContent["comparison"] }) {
  const { columns } = comparison;
  const rows = comparison.rows.filter((r) => filled(r.label, r.cells, r.rb));
  const label = `${(comparison.title || "Ways to hire").replace(/[\s,.:;]+$/, "")} compared`;
  return (
    <section className="content-section" id="comparison">
      {" "}
      <div className="wrap">
        {" "}
        {filled(comparison.title, comparison.title_highlight, comparison.intro) ? (
          <div className="content-heading">
            <ContentTitle title={comparison.title} highlight={comparison.title_highlight} separator="break" />
            {comparison.intro ? (
              <p>
                {comparison.intro}
              </p>
            ) : null}
          </div>
        ) : null}
        {" "}
        {rows.length ? (
          <div className="rb-cmp">
            <div className="cmp-scroll">
              <div className="cmp-grid" role="group" aria-label={label} style={{ "--n": String(columns.length), "--r": String(rows.length + 1) } as CSSProperties}>
                {" "}
                <div className="cmp-base-panel" aria-hidden="true" />
                <div className="cmp-rb-panel" aria-hidden="true" />
                {" "}
                <div className="cmp-head cmp-corner" />
                {columns.map((col, i) => (
                  <div key={i} className="cmp-head">
                    <span className="cmp-name">
                      {col}
                    </span>
                  </div>
                ))}
                <div className="cmp-head cmp-rb">
                  <span className="cmp-name">
                    {comparison.rb_label}
                  </span>
                </div>
                {rows.map((row, r) => {
                  const last = r === rows.length - 1 ? " cmp-last" : "";
                  return (
                    <Fragment key={r}>
                      {" "}
                      <div className={`cmp-label${last}`}>
                        {row.label}
                      </div>
                      {columns.map((_, c) => (
                        <div key={c} className={`cmp-cell${last}`}>
                          {row.cells[c] ?? ""}
                        </div>
                      ))}
                      <div className={`cmp-cell cmp-rb${last}`}>
                        {row.rb}
                      </div>
                    </Fragment>
                  );
                })}
                {" "}
              </div>
            </div>
          </div>
        ) : null}
        {" "}
      </div>
      {" "}
    </section>
  );
}
