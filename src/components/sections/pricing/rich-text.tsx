import { Fragment } from "react";
import { dollars, type RichTokens } from "@/lib/pricing";

/** A text from the CRM with **bold** and prices such as {fee} or {$599}. */
export default function RichText({ text, tokens }: { text: string; tokens: RichTokens }) {
  const withPrices = (part: string) =>
    part.split(/(\{[^{}]+\})/).map((piece, i) => {
      const name = /^\{(.+)\}$/.exec(piece)?.[1];
      if (!name) return <Fragment key={i}>{piece}</Fragment>;
      const amount = /^\$(\d+)$/.exec(name)?.[1];
      const token = amount
        ? { text: dollars(Number(amount)), attributes: { "data-usd": amount } }
        : tokens[name];
      return token ? <span key={i} {...token.attributes}>{token.text}</span> : null;
    });

  return text
    .split(/\*\*(.+?)\*\*/)
    .map((part, i) =>
      i % 2 ? <strong key={i}>{withPrices(part)}</strong> : <Fragment key={i}>{withPrices(part)}</Fragment>,
    );
}
