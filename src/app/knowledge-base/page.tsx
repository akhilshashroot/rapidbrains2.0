import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import "@/styles/site/knowledge-base.css";
import TopicBrowser from "@/components/sections/knowledge-base/topic-browser";
import OptionalLink from "@/components/sections/knowledge-base/optional-link";
import { getKnowledgeBase } from "@/lib/knowledge-base.server";
import { pageMetadata } from "@/lib/page-metadata";

// Rebuilt at once after an edit in the CRM (src/app/api/refresh), and every 5 minutes in case that call is missed.
export const revalidate = 300;

export async function generateMetadata() {
  const { header } = await getKnowledgeBase();
  return pageMetadata({ title: header.seo_title, description: header.seo_description, path: "/knowledge-base/" });
}

const TRAIL = [{ name: "Home", path: "/" }, { name: "Insights", path: "/insights/" }, { name: "Knowledge base" }];

export default async function KnowledgeBasePage() {
  const { header, topics, help } = await getKnowledgeBase();
  return (
    <GuidePageFrame trail={TRAIL} current={[35]}>
      <section className="rb-hg gh-hero">
        <div className="wrap">
          <Breadcrumbs trail={TRAIL} />
          <h1>{header.title}</h1>
          <p className="gh-lede">{header.intro}</p>
        </div>
      </section>
      <TopicBrowser topics={topics} />
      <section className="gh-sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="gh-h">
            <div>
              <h2>{help.title}</h2>
            </div>
          </div>
          <div className="kb-help">
            {help.links.map(({ title, text, url }, i) => (
              <OptionalLink key={i} url={url}>
                {title}
                {text && <small>{text}</small>}
              </OptionalLink>
            ))}
          </div>
        </div>
      </section>
    </GuidePageFrame>
  );
}
