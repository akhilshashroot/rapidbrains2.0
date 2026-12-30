"use client";

import { useState } from "react";
import { TOPICS, type Audience } from "@/components/sections/knowledge-base/topics";
import { href } from "@/lib/paths";

const AUDIENCES: Audience[] = ["companies", "talent"];

/** The help topics for companies or for talent. */
export default function TopicBrowser() {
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
          {TOPICS.map((topic) => (
            <div key={topic.id} className="kb-topic" id={`t-${topic.id}`} hidden={topic.audience !== audience}>
              <span className="i">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {topic.icon}
                </svg>
              </span>
              <h3>{topic.name}</h3>
              <p>{topic.description}</p>
              <ul>
                {topic.articles.map(({ title, path }) => (
                  <li key={title}>{path ? <a href={href(path)}>{title}</a> : <span>{title}</span>}</li>
                ))}
              </ul>
              <small>
                {topic.articles.length} articles · {topic.articles.filter(({ path }) => path).length} available now
              </small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
