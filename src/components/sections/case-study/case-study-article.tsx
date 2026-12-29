/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
"use client";

import { useEffect, useState, type MouseEvent, type ReactNode } from "react";
import Eyebrow from "@/components/sections/case-study/eyebrow";
import { caseStudyImage, showImageCopy, type CaseStudy, type KpiIcon } from "@/lib/case-studies";
import { href } from "@/lib/paths";

export const SECTIONS = [
  ["ov", "Overview"],
  ["ch", "The challenge"],
  ["rk", "Key risks"],
  ["so", "The solution"],
  ["vt", "Vetting protocol"],
  ["im", "Business impact"],
  ["st", "Tech stack"],
] as const;

type SectionId = (typeof SECTIONS)[number][0];

const KPI_ICONS: Record<KpiIcon, ReactNode> = {
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="2" />
      <rect x="13" y="4" width="7" height="7" rx="2" />
      <rect x="4" y="13" width="7" height="7" rx="2" />
      <rect x="13" y="13" width="7" height="7" rx="2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5l7 3v5c0 4.3-3 7.6-7 9-4-1.4-7-4.7-7-9v-5z" />
      <path d="M9 12l2.2 2.2L15.5 10" />
    </>
  ),
  trend: (
    <>
      <path d="M5 17l5-5 3 3 6-7" />
      <path d="M14 8h5v5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19c.6-3 2.8-4.8 5.5-4.8s4.9 1.8 5.5 4.8" />
      <path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.6c1.6.6 2.7 2.1 3 4.4" />
    </>
  ),
};

const number = (index: number) => String(index + 1).padStart(2, "0");

function Tags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <div className="tags">
      {tags.map((tag, index) => (
        <span key={index}>{tag}</span>
      ))}
    </div>
  );
}

/** Marks the section being read, for the "On this page" menu. */
function useCurrentSection(ids: SectionId[]) {
  const [current, setCurrent] = useState(ids[0]);
  const key = ids.join();
  useEffect(() => {
    const onScroll = () => {
      const passed = (key.split(",") as SectionId[]).filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160,
      );
      setCurrent(passed.at(-1) ?? (key.split(",")[0] as SectionId));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [key]);
  return current;
}

/** Scrolls without touching the hash, which names the case study. */
function scrollToSection(event: MouseEvent, id: SectionId) {
  const target = document.getElementById(id);
  if (!target) return;
  event.preventDefault();
  window.scrollTo({
    top: target.getBoundingClientRect().top + window.scrollY - 100,
    behavior: "smooth",
  });
}

export default function CaseStudyArticle({ study }: { study: CaseStudy }) {
  const { content } = study;
  const { overview, challenge, risks, solution, vetting, impact, stack } = content;

  // Sections left empty in the CRM are not shown.
  const bodies: Record<SectionId, ReactNode> = {
    ov: overview.paragraphs.length > 0 &&
      overview.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>),
    ch: challenge.items.length > 0 && (
      <div className="nums">
        {challenge.items.map((item, index) => (
          <div key={index}>
            <i>{number(index)}</i>
            <div>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    ),
    rk: risks.items.length > 0 && (
      <div className="risks">
        {risks.items.map((item, index) => (
          <div key={index}>
            <small>{item.tag}</small>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    ),
    so: solution.items.length > 0 && (
      <div className="pillars-panel">
        <div className="pillars">
          {solution.items.map((item, index) => (
            <div key={index}>
              <em>{number(index)}</em>
              <h4>{item.title}</h4>
              <p>{item.text}</p>
              <Tags tags={item.tags} />
            </div>
          ))}
        </div>
      </div>
    ),
    vt: vetting.items.length > 0 && (
      <div className="steps">
        {vetting.items.map((item, index) => (
          <div key={index}>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    ),
    im: (impact.items.length > 0 || impact.quote) && (
      <>
        <div className="impact">
          {impact.items.map((item, index) => (
            <div key={index}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        {impact.quote && (
          <div className="pull" style={{ marginTop: 34 }}>
            <blockquote>{impact.quote}</blockquote>
            <cite>The takeaway</cite>
          </div>
        )}
      </>
    ),
    st: stack.length > 0 && (
      <div className="stack">
        {stack.map((group, index) => (
          <div key={index}>
            <b>{group.name}</b>
            <Tags tags={group.tags} />
          </div>
        ))}
      </div>
    ),
  };
  const headings = {
    ov: overview.heading,
    ch: challenge.heading,
    rk: risks.heading,
    so: solution.heading,
    vt: vetting.heading,
    im: impact.heading,
    st: { lead: "The environment", accent: "we staffed for." },
  };
  const sections = SECTIONS.filter(([id]) => bodies[id]);
  const current = useCurrentSection(sections.map(([id]) => id));

  return (
    <>
      <section className="d-hero ih">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href={href("/")}>Home</a>
            {" / "}
            <a href={href("/insights/")}>Insights</a>
            {" / "}
            <a href={href("/insights/#case-studies")}>Case Studies</a>
            {" / "}
            <b>{study.industry}</b>
          </nav>
          <div className="d-top">
            <div>
              <div className="chipline">
                {content.chips.map((chip, index) => (
                  <span key={index}>{chip}</span>
                ))}
              </div>
              <h1>{study.title}</h1>
              <p className="lede">{content.lede || study.summary}</p>
            </div>
            <figure className="d-img">
              <img
                src={caseStudyImage(study.image_url)}
                alt={study.image_alt}
                fetchPriority="high"
                decoding="async"
                onError={(event) => showImageCopy(event.currentTarget)}
              />
            </figure>
          </div>
          {content.facts.length > 0 && (
            <div className="facts">
              {content.facts.map((fact, index) => (
                <div key={index}>
                  <small>{fact.label}</small>
                  <b>{fact.value}</b>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      {content.kpis.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="kpi2">
              {content.kpis.map((kpi, index) => (
                <div key={index}>
                  <span className="ki">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {KPI_ICONS[kpi.icon]}
                    </svg>
                  </span>
                  <strong>{kpi.value}</strong>
                  <b>{kpi.label}</b>
                  <span>{kpi.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {sections.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="wrap body">
            <nav className="toc" aria-label="On this page">
              <p>On this page</p>
              {sections.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={id === current ? "on" : undefined}
                  onClick={(event) => scrollToSection(event, id)}
                >
                  {label}
                </a>
              ))}
              <a className="btn" href="#callback">
                Book a Call
              </a>
            </nav>
            <div className="art">
              {sections.map(([id, label]) => (
                <section id={id} key={id}>
                  <Eyebrow>{label}</Eyebrow>
                  <h2>
                    {headings[id].lead} <span>{headings[id].accent}</span>
                  </h2>
                  {bodies[id]}
                </section>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
