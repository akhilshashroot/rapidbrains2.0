import { Inline, Paragraphs } from "@/lib/blog/inline";
import type { ArticleBlock } from "@/lib/knowledge-base.server";

/** One part of a knowledge base article. */
export default function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "text":
      return <Paragraphs text={block.text} />;
    case "heading":
      return <h2>{block.text}</h2>;
    case "list":
    case "steps": {
      const List = block.type === "steps" ? "ol" : "ul";
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "table":
      return (
        <table className="kba-tbl">
          <thead>
            <tr>
              {block.columns.map((name, i) => (
                <th key={i}>{name}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((cells, i) => (
              <tr key={i}>
                {cells.map((cell, j) => (
                  <td key={j}>
                    <Inline text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
  }
}
