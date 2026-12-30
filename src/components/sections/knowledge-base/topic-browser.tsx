"use client";

import { useState } from "react";
import OptionalLink from "@/components/sections/knowledge-base/optional-link";
import TopicIcon from "@/components/sections/knowledge-base/topic-icon";
import type { Audience, Topic } from "@/lib/knowledge-base";

const AUDIENCES: Audience[] = ["companies", "talent"];

/** The help topics for companies or for talent. */
export default function TopicBrowser({ topics }: { topics: Topic[] }) {
  const [audience, setAudience] = useState<Audience>("companies");
  return (
    <section className="gh-sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="gh-h">
          <div>
            <h2>Help for {audience}</h2>
            <p>Browse by topic.</p>
          </div>
          <div className="kb-aud" role="group" aria-label="Show help for">
            {AUDIENCES.map((name) => (
              <button
                key={name}
                type="button"
                className={name === audience ? "on" : undefined}
                aria-pressed={name === audience}
                onClick={() => setAudience(name)}
              >
                For {name}
              </button>
            ))}
          </div>
        </div>
        <div className="kb-topics">
          {topics.map((topic) => (
            <div key={topic.code} className="kb-topic" id={`t-${topic.code}`} hidden={topic.audience !== audience}>
              <span className="i">
                <TopicIcon name={topic.icon} />
              </span>
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <ul>
                {topic.articles.map(({ title, url }, i) => (
                  <li key={i}>
                    <OptionalLink url={url} markSoon>
                      {title}
                    </OptionalLink>
                  </li>
                ))}
              </ul>
              <small>
                {topic.articles.length} {topic.articles.length === 1 ? "article" : "articles"} ·{" "}
                {topic.articles.filter(({ url }) => url).length} available now
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
