import { guidePath, type GuideCard, type GuideCategory } from "@/lib/guides";
import { href } from "@/lib/paths";

type Props = { guides: GuideCard[]; categories: GuideCategory[]; current: string };

/** Below the list of a category page: the other categories and a call to action. */
export default function CategoryFooter({ guides, categories, current }: Props) {
  const count = (key: string) => {
    const n = guides.filter((guide) => guide.category === key).length;
    return `${n} ${n === 1 ? "guide" : "guides"}`;
  };
  return (
    <>
      <section className="gh-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gh-h">
            <div>
              <h2>Other guide categories</h2>
            </div>
          </div>
          <div className="gh-others">
            {categories.filter(({ slug }) => slug !== current).map(({ slug, name }) => (
              <a key={slug} href={href(guidePath(slug))}>
                {name}
                <small>{count(slug)}</small>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="gh-sec">
        <div className="wrap">
          <div className="gh-cta">
            <div>
              <h2>Need a hand with a hire?</h2>
              <p>Tell us the role. We’ll send vetted profiles within 24 hours.</p>
            </div>
            <a href="#callback">Talk to a hiring expert</a>
          </div>
        </div>
      </section>
    </>
  );
}
