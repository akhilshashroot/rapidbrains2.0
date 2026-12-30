import GuidePageFrame, { Breadcrumbs } from "@/components/sections/guides/guide-page-frame";
import "@/styles/site/guides.css";
import "@/styles/site/knowledge-base-article.css";
import ArticleFeedback from "@/components/sections/knowledge-base/article-feedback";
import { TOPICS } from "@/components/sections/knowledge-base/topics";
import { pageMetadata } from "@/lib/page-metadata";
import { href } from "@/lib/paths";

const PATH = "/knowledge-base/how-billing-works/";

export const metadata = pageMetadata({
  title: "How Billing Works | RapidBrains Knowledge Base",
  description:
    "How RapidBrains billing works: monthly invoices, hourly and monthly rates, permanent hiring and EOR fees, currencies and rate changes.",
  path: PATH,
  type: "article",
});

const TOPIC = TOPICS.find(({ id }) => id === "billing")!;

const TRAIL = [
  { name: "Home", path: "/" },
  { name: "Knowledge base", path: "/knowledge-base/" },
  { name: TOPIC.name, path: `/knowledge-base/#t-${TOPIC.id}` },
  { name: "How billing works" },
];

export default function HowBillingWorksPage() {
  return (
    <GuidePageFrame trail={TRAIL} current={[35]}>
      <section className="rb-hg gh-hero">
        <div className="wrap">
          <Breadcrumbs trail={TRAIL} />
          <h1>How billing works</h1>
          <p className="gh-lede">What you pay for, when invoices arrive and how to pay them.</p>
          <div className="kba-meta">
            <span>For companies</span>
            <span>·</span>
            <span>3 min read</span>
            <span>·</span>
            <span>Updated Dec 2026</span>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="kba">
          <aside className="kba-side" aria-label="Billing articles">
            <small>{TOPIC.name}</small>
            {TOPIC.articles.map(({ title, path }) =>
              path ? (
                <a
                  key={title}
                  className={path === PATH ? "on" : undefined}
                  aria-current={path === PATH ? "page" : undefined}
                  href={href(path)}
                >
                  {title}
                </a>
              ) : (
                <span key={title}>{title}</span>
              ),
            )}
            <a href={href("/knowledge-base/")} style={{ marginTop: 14, borderLeftColor: "transparent" }}>
              ← All help topics
            </a>
          </aside>
          <article className="kba-body">
            <div className="kba-sum">
              <b>In short</b>
              You get one invoice a month covering everyone who works for you through RapidBrains. Rates are
              all-inclusive, with no hiring fee for contract developers.
            </div>
            <h2>What you are billed for</h2>
            <table className="kba-tbl">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>How it is billed</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contract developers</td>
                  <td>Hourly rate × approved hours for the month. Rates start at $25/hr.</td>
                </tr>
                <tr>
                  <td>Dedicated teams</td>
                  <td>A fixed monthly fee per team member, from $3,999 per tech per month (teams of 3 or more).</td>
                </tr>
                <tr>
                  <td>Permanent hiring</td>
                  <td>
                    A one-time fee of 9% of the hire’s annual gross salary, invoiced when the hire starts. Includes a
                    90-day replacement window.
                  </td>
                </tr>
                <tr>
                  <td>Employ Globally (EOR)</td>
                  <td>
                    A monthly fee from $199 per employee, plus the employee’s salary and employment costs in their
                    country.
                  </td>
                </tr>
              </tbody>
            </table>
            {/* The source had open "[confirm]" notes on the approval deadline, invoice day, payment terms,
                currencies and notice period. Add those details here once they are confirmed. */}
            <h2>When invoices arrive</h2>
            <ol>
              <li>At the end of each month, your team’s hours are approved in the platform.</li>
              <li>We issue your invoice in the following month.</li>
              <li>Payment is due by the date shown on the invoice.</li>
            </ol>
            <p>
              You can see and download every invoice from your account. See <i>Downloading invoices</i> (coming soon).
            </p>
            <h2>Currency</h2>
            <p>Your invoice currency is agreed when you sign your contract.</p>
            <h2>Rate changes</h2>
            <p>
              Your rate is fixed in your contract. If a rate needs to change, for example when a developer moves to a
              more senior role, we agree it with you in writing before it applies.
            </p>
            <h2>Questions about an invoice</h2>
            <p>
              Email <a href="mailto:contact@rapidbrains.com">contact@rapidbrains.com</a> with the invoice number.
            </p>
            <ArticleFeedback />
            <div className="kba-rel">
              <h2>Related</h2>
              <a href={href("/pricing/")}>Pricing</a>
              <a href={href("/guides/hiring-models-explained/")}>Hiring models explained</a>
              <span>Payment methods (coming soon)</span>
            </div>
          </article>
        </div>
      </div>
    </GuidePageFrame>
  );
}
