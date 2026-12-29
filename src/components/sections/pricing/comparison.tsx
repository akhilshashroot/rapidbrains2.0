import { Fragment, type CSSProperties } from "react";
import { PLAN_KEYS, priceTokens, type PricingPage, type RichTokens } from "@/lib/pricing";
import RichText from "./rich-text";
import SectionHeading from "./section-heading";

type CellProps = { type: string; text: string; tokens: RichTokens };

function Cell({ type, text, tokens }: CellProps) {
  if (type === "text") {
    const content = <RichText text={text} tokens={tokens} />;
    // A cell stacks its children: a bold price goes above its text, anything else stays on one line.
    return text.includes("**") ? content : <span>{content}</span>;
  }
  return (
    <>
      {type === "yes" ? (
        <span className="cmp-check" aria-label="Included">✓</span>
      ) : (
        <span className="pr-dash" aria-label="Not included">–</span>
      )}
      {text && <small><RichText text={text} tokens={tokens} /></small>}
    </>
  );
}

export default function ComparisonSection({ page }: { page: PricingPage }) {
  const { comparison, plans } = page;
  const tokens = priceTokens(page);
  return (
    <section className="rbh-sec rbh-sec--soft" id="comparison">
      <div className="rbh-wrap">
        <SectionHeading {...comparison} />
        <div className="cmp-scroll rbh-rv">
          <div
            className="cmp-grid pr-cmp"
            role="group"
            aria-label="Compare pricing across the four hiring models"
            style={{ "--rows": comparison.rows.length + 1 } as CSSProperties}
          >
            <div className="cmp-base-panel" aria-hidden="true" />
            <div className="pr-col-hl" aria-hidden="true" />
            <div className="cmp-head cmp-corner" />
            {PLAN_KEYS.map((key) => (
              <div key={key} className="cmp-head">
                <span className="cmp-name">{plans[key].name}</span>
              </div>
            ))}
            {comparison.rows.map((row, i) => (
              <Fragment key={i}>
                <div className="cmp-label">{row.label}</div>
                {PLAN_KEYS.map((key) => (
                  <div key={key} className="cmp-cell">
                    <Cell {...row[key]} tokens={tokens} />
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
