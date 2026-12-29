"use client";

import { useEffect, useState } from "react";
import CaseStudyArticle, { SECTIONS } from "@/components/sections/case-study/case-study-article";
import RelatedStories from "@/components/sections/case-study/related-stories";
import {
  fetchCaseStudies,
  fetchCaseStudy,
  type CaseStudy,
  type CaseStudyCard,
} from "@/lib/case-studies";
import { href } from "@/lib/paths";

type State =
  | { status: "loading" | "error" }
  | { status: "ready"; study: CaseStudy | null; all: CaseStudyCard[] };

/** The case study named in the hash; empty when the hash is missing or points at part of the page. */
function hashSlug() {
  const hash = location.hash.slice(1).toLowerCase();
  const isPagePart = SECTIONS.some(([id]) => id === hash) || document.getElementById(hash);
  return isPagePart ? "" : hash;
}

async function loadState(): Promise<State> {
  try {
    const wanted = hashSlug();
    const list = fetchCaseStudies();
    const slug = wanted || (await list)[0]?.slug;
    const [all, study] = await Promise.all([list, slug ? fetchCaseStudy(slug) : null]);
    return { status: "ready", study, all };
  } catch (error) {
    console.error(error);
    return { status: "error" };
  }
}

export default function CaseStudyView() {
  const [state, setState] = useState<State>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let latest = 0;
    const load = async () => {
      const request = ++latest;
      const next = await loadState();
      if (request === latest) setState(next);
    };
    const onHashChange = () => {
      if (!hashSlug()) return;
      window.scrollTo(0, 0);
      load();
    };
    load();
    window.addEventListener("hashchange", onHashChange);
    return () => {
      latest = -1;
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [attempt]);

  const study = state.status === "ready" ? state.study : null;
  useEffect(() => {
    if (study) document.title = `Case Study: ${study.title} | RapidBrains`;
  }, [study]);

  if (state.status === "loading") {
    return (
      <section className="d-hero ih" style={{ minHeight: "80vh" }} aria-busy="true">
        <div className="wrap" role="status">
          Loading case study…
        </div>
      </section>
    );
  }

  return (
    <>
      {study ? (
        <CaseStudyArticle key={study.slug} study={study} />
      ) : (
        <section className="d-hero ih">
          <div className="wrap" role="alert">
            <h1>
              {state.status === "error"
                ? "We couldn’t load this case study."
                : "This case study isn’t available."}
            </h1>
            <p className="lede" style={{ marginBottom: 28 }}>
              {state.status === "error"
                ? "Please check your connection and try again."
                : "It may have been moved or unpublished."}
            </p>
            {state.status === "error" ? (
              <button
                className="btn"
                type="button"
                onClick={() => {
                  setState({ status: "loading" });
                  setAttempt(attempt + 1);
                }}
              >
                Try again
              </button>
            ) : (
              <a className="btn" href={href("/insights/#case-studies")}>
                View all case studies
              </a>
            )}
          </div>
        </section>
      )}
      {state.status === "ready" && (
        <RelatedStories
          // The card is built around its big figure, so stories without one are left out.
          stories={state.all.filter((story) => story.slug !== study?.slug && story.highlight.value)}
        />
      )}
    </>
  );
}
