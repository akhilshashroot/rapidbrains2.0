import { filled } from "@/lib/hire/sections";
import type { HireHeading } from "@/lib/hire/types";

/** Parts shared by the sections, each one left out when nothing is written in it. */

/** `dot`: the small dot before the text (section headings have it, the vetting card's kicker does not). */
export function Kicker({ text, style, dot = true }: { text: string; style?: React.CSSProperties; dot?: boolean }) {
  if (!text) return null;
  return (
    <span className="rbh-kicker" style={style}>
      {dot ? <i /> : null}
      {text}
    </span>
  );
}

/** A two-line heading; the second line only when it is written. */
export function Title({ title, highlight }: { title: string; highlight: string }) {
  if (!filled(title, highlight)) return null;
  return (
    <h2 className="rbh-h2">
      {title}
      {highlight ? (
        <>
          <br />
          <span>
            {highlight}
          </span>
        </>
      ) : null}
    </h2>
  );
}

/** Kicker, heading and lede: how most sections open. */
export function SectionHead({ heading }: { heading: HireHeading }) {
  const titles = filled(heading.kicker, heading.title, heading.title_highlight);
  if (!titles && !heading.lede) return null;
  return (
    <div className="rbh-head rbh-rv">
      {" "}
      {titles ? (
        <div>
          <Kicker text={heading.kicker} />
          <Title title={heading.title} highlight={heading.title_highlight} />
        </div>
      ) : null}
      {" "}
      {heading.lede ? (
        <p className="rbh-lede">
          {heading.lede}
        </p>
      ) : null}
      {" "}
    </div>
  );
}

/** The big figure above some sections, e.g. "5 stages". */
export function BigNumber({ value, suffix, text, space = "" }: { value: string; suffix: string; text: string; space?: string }) {
  if (!filled(value, suffix, text)) return null;
  return (
    <div className="rbh-bignum rbh-rv">
      {value || suffix ? (
        <strong>
          {value}
          {suffix ? (
            <small>
              {`${space}${suffix}`}
            </small>
          ) : null}
        </strong>
      ) : null}
      {text ? (
        <span>
          {text}
        </span>
      ) : null}
    </div>
  );
}

/** A link styled as a button, e.g. "Book a call". */
export function CallToAction({ label, className = "rbh-btn" }: { label: string; className?: string }) {
  if (!label) return null;
  return (
    <a className={className} href="#callback">
      {label}
    </a>
  );
}

/** The heading of a section that uses the site-wide "content" styles (comparison, FAQ, profiles). */
export function ContentTitle({ title, highlight, separator }: { title: string; highlight: string; separator: "space" | "break" }) {
  if (!filled(title, highlight)) return null;
  return (
    <h2>
      {highlight && separator === "space" ? `${title} ` : title}
      {highlight ? (
        <>
          {separator === "break" ? <br /> : null}
          <span className="muted-word">
            {highlight}
          </span>
        </>
      ) : null}
    </h2>
  );
}
