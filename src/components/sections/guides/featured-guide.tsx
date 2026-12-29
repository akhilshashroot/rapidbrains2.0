import { guideHref, type GuideCard } from "@/lib/guides";

export default function FeaturedGuide({ guide }: { guide: GuideCard }) {
  const about = [guide.category_name, guide.read_minutes && `${guide.read_minutes} min read`];
  return (
    <section className="gh-sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="gh-h">
          <div>
            <h2>Featured guide</h2>
          </div>
        </div>
        <a className="gh-feat" href={guideHref(guide)}>
          <div className="v">
            <ol>
              {guide.chapters.map((chapter, i) => (
                <li key={i}>{chapter}</li>
              ))}
            </ol>
          </div>
          <div className="b">
            <small>{about.filter(Boolean).join(" · ")}</small>
            <h3>{guide.title}</h3>
            <p>{guide.description}</p>
            <span className="btn">Start reading</span>
          </div>
        </a>
      </div>
    </section>
  );
}
