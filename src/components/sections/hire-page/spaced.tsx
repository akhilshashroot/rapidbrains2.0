import { Fragment, type ReactNode } from "react";

/**
 * A list rendered the way the hand-built page writes it: a space before every item and one after
 * the last ({" "}<li/>{" "}<li/>{" "}), so the markup matches it exactly.
 */
export function Spaced<T>({ items, children }: { items: T[]; children: (item: T, index: number) => ReactNode }) {
  return (
    <>
      {items.map((item, i) => (
        <Fragment key={i}>
          {" "}
          {children(item, i)}
        </Fragment>
      ))}
      {" "}
    </>
  );
}

/** "**Lead.** text": the text after the bold lead-in, with the space the original puts there. */
export function afterLead(text: string): string {
  if (!text) return "";
  return /^[,.;:!?)]/.test(text) ? text : ` ${text}`;
}
