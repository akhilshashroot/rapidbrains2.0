import { Inline, Paragraphs } from "@/lib/blog/inline";
import type { LegalBlock } from "@/lib/legal-documents";

const SUB_POINT = "- ";

/** Each point with the sub-points below it. */
function toPoints(items: string[]) {
  const points: { text: string; subPoints: string[] }[] = [];
  for (const item of items) {
    const parent = points.at(-1);
    if (parent && item.startsWith(SUB_POINT)) parent.subPoints.push(item.slice(SUB_POINT.length));
    else points.push({ text: item, subPoints: [] });
  }
  return points;
}

/** One part of a section of a legal document. */
export default function LegalBlockView({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "text":
      return <Paragraphs text={block.text} />;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul>
          {toPoints(block.items).map(({ text, subPoints }, i) => (
            <li key={i}>
              <Inline text={text} />
              {subPoints.length > 0 && (
                <ul>
                  {subPoints.map((subPoint, j) => (
                    <li key={j}>
                      <Inline text={subPoint} />
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      );
  }
}
