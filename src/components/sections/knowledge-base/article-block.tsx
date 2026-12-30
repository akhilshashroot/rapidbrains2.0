import { Inline, Paragraphs } from "@/lib/blog/inline";
import type { ArticleBlock } from "@/lib/knowledge-base.server";

/** One part of a knowledge base article. `id` is the anchor of a heading. */
export default function ArticleBlockView({ block, id }: { block: ArticleBlock; id?: string }) {
  switch (block.type) {
    case "text":
      return <Paragraphs text={block.text} />;
    case "heading":
      return <h2 id={id}>{block.text}</h2>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "note":
      return (
        <p className="gd-note">
          <Inline text={block.text} />
        </p>
      );
    case "facts":
      return (
        <div className="gd-facts">
          {block.items.map(({ label, value }, i) => (
            <div key={i}>
              <small>{label}</small>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
      );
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
        <div className="gd-table">
          <table>
            <thead>
              <tr>
                {block.columns.map((name, i) => (
                  <th key={i} scope="col">
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map(([name, ...cells], i) => (
                <tr key={i}>
                  <th scope="row">
                    <Inline text={name} />
                  </th>
                  {cells.map((cell, j) => (
                    <td key={j}>
                      <Inline text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}
