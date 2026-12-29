import Eyebrow from "@/components/sections/case-study/eyebrow";
import { caseStudyImage, showImageCopy, type CaseStudyCard } from "@/lib/case-studies";
import { href } from "@/lib/paths";

const MAX_STORIES = 4;
const THUMBS = ["t1", "t2", "t3"];

export default function RelatedStories({ stories }: { stories: CaseStudyCard[] }) {
  if (!stories.length) return null;
  return (
    <section className="related" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="bar">
          <div>
            <Eyebrow>More case studies</Eyebrow>
            <h2 style={{ fontSize: "clamp(28px,2.6vw,42px)", marginTop: 12 }}>
              Related <span>stories.</span>
            </h2>
          </div>
          <a className="btn btn--ghost" href={href("/insights/#case-studies")}>
            View all
          </a>
        </div>
        <div className="grid grid4">
          {stories.slice(0, MAX_STORIES).map((story, index) => (
            <a className="card" key={story.slug} href={href(`/case-study/#${story.slug}`)}>
              <div className={`thumb ${THUMBS[index % THUMBS.length]}`}>
                <img
                  src={caseStudyImage(story.image_url)}
                  alt={story.image_alt}
                  loading="lazy"
                  decoding="async"
                  onError={(event) => showImageCopy(event.currentTarget)}
                />
                <em>{story.industry}</em>
                <div>
                  <strong>{story.highlight.value}</strong>
                  <small>{story.highlight.label}</small>
                </div>
              </div>
              <div className="card-b">
                <span className="k">{story.highlight.note}</span>
                <h3>{story.title}</h3>
                <span className="rd">Read case study →</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
