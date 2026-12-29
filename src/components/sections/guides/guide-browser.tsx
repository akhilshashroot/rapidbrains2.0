"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { HIRING, guideHref, type GuideCard, type GuideCategory } from "@/lib/guides";

const POPULAR = ["React.js", "Hiring models", "Employer of Record", "Payroll", "Onboarding"];
const FAMILIES = ["General", "Engineering", "Mobile", "Data & AI", "Cloud & QA", "Design & Product"];

const formatMonth = (day: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(day));

function Card({ guide, label }: { guide: GuideCard; label: string }) {
  const inside = (
    <>
      <span className="k">{label}</span>
      <h3>{guide.title}</h3>
      <p>{guide.description || "Planned guide."}</p>
      <div className="m">
        {guide.available ? (
          <>
            <span>
              <b>{guide.link_url ? "Hire page guide" : "Guide"}</b>
            </span>
            {guide.read_minutes && <span>{guide.read_minutes} min read</span>}
            <span>Updated {formatMonth(guide.updated_on)}</span>
          </>
        ) : (
          <span className="gh-tag s">Coming soon</span>
        )}
      </div>
    </>
  );
  return guide.available ? (
    <a className="gh-card" href={guideHref(guide)}>
      {inside}
    </a>
  ) : (
    <div className="gh-card soon">{inside}</div>
  );
}

/** Two rows of cards that scroll sideways, a page at a time. */
function useSlider(content: string) {
  const ref = useRef<HTMLDivElement>(null);
  const [{ pages, page, start, end }, setPosition] = useState({ pages: 1, page: 0, start: true, end: true });
  useEffect(() => {
    const slider = ref.current;
    if (!slider) return;
    const update = () => {
      const { scrollLeft, scrollWidth, clientWidth } = slider;
      setPosition({
        pages: Math.max(1, Math.ceil((scrollWidth - 2) / clientWidth)),
        page: Math.round(scrollLeft / clientWidth),
        start: scrollLeft <= 2,
        end: scrollLeft + clientWidth >= scrollWidth - 2,
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(slider);
    slider.addEventListener("scroll", update, { passive: true });
    slider.scrollLeft = 0;
    update();
    return () => {
      observer.disconnect();
      slider.removeEventListener("scroll", update);
    };
  }, [content]);
  const move = (direction: 1 | -1) =>
    ref.current?.scrollBy({ left: direction * ref.current.clientWidth, behavior: "smooth" });
  return { sliderRef: ref, pages, page, start, end, move };
}

type Props = {
  guides: GuideCard[];
  categories: GuideCategory[];
  /** A category page; without it, the page with all guides. */
  category?: GuideCategory;
  /** Breadcrumbs, title and introduction. */
  intro: ReactNode;
  /** Between the search and the list. */
  children?: ReactNode;
};

/** The search in the page header and the list of guides it filters. */
export default function GuideBrowser({ guides, categories, category, intro, children }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const list = useRef<HTMLElement>(null);
  const hiring = category?.slug === HIRING;
  const hiringPage = categories.find(({ slug }) => slug === HIRING);
  const text = query.toLowerCase().trim();

  const shown = guides.filter((guide) => {
    if (category && guide.category !== category.slug) return false;
    // Planned guides per role would flood the page with all guides; the search does find them.
    if (!category && !text && !guide.available && guide.family && guide.family !== "General") return false;
    if (filter !== "All" && (category ? guide.family : guide.category) !== filter) return false;
    const { title, description, family, category_name } = guide;
    return [title, description, family, category_name].join(" ").toLowerCase().includes(text);
  });
  const { sliderRef, ...slider } = useSlider(shown.map((guide) => guide.slug).join());

  const search = (value: string) => {
    setQuery(value);
    if (!category && value) list.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const placeholder = category
    ? category.search || `Search ${category.name}`
    : "Search guides, e.g. React.js, EOR, onboarding";
  const filters = category
    ? FAMILIES.filter((family) => guides.some((guide) => guide.family === family)).map((family) => [family, family])
    : categories.map(({ slug, name }) => [slug, name]);
  const cards = (rows: GuideCard[]) =>
    rows.map((guide) => (
      <Card
        key={guide.slug}
        guide={guide}
        label={(category && guide.family) || guide.category_name}
      />
    ));
  const available = shown.filter((guide) => guide.available).length;
  const general = shown.filter((guide) => guide.family === "General");
  const byRole = shown.filter((guide) => guide.family !== "General");

  return (
    <>
      <section className="rb-hg gh-hero">
        <div className="wrap">
          {intro}
          <div className="gh-search" role="search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              placeholder={placeholder}
              aria-label={placeholder}
              autoComplete="off"
              value={query}
              onChange={(event) => search(event.target.value)}
            />
          </div>
          {!category && (
            <div className="gh-pop">
              <span>Popular:</span>
              {POPULAR.map((word) => (
                <button key={word} type="button" onClick={() => search(word)}>
                  {word}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      {children}
      <section className="gh-sec" id="all" ref={list} style={category ? undefined : { scrollMarginTop: 90 }}>
        <div className="wrap">
          <div className="gh-h">
            <div>
              <h2>{category?.name ?? "All guides"}</h2>
              <p aria-live="polite">
                {!category && !text
                  ? `Showing published and planned guides.${hiringPage ? ` More role guides are on the ${hiringPage.name} page.` : ""}`
                  : `${shown.length} ${shown.length === 1 ? "guide" : "guides"} · ${available} available now`}
              </p>
            </div>
            {!category && (
              <div className="gh-nav">
                <button type="button" aria-label="Previous guides" disabled={!shown.length || slider.start} onClick={() => slider.move(-1)}>
                  ←
                </button>
                <button type="button" aria-label="Next guides" disabled={!shown.length || slider.end} onClick={() => slider.move(1)}>
                  →
                </button>
              </div>
            )}
          </div>
          {(!category || hiring) && (
            <div className="gh-chips" role="group" aria-label={hiring ? "Filter by role family" : "Filter by category"}>
              {[["All", "All"], ...filters].map(([value, name]) => (
                <button
                  key={value}
                  type="button"
                  className={filter === value ? "on" : undefined}
                  aria-pressed={filter === value}
                  onClick={() => setFilter(value)}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
          <div>
            {!shown.length ? (
              <div className="gh-empty">
                <b>{text ? `No guide matches “${query.trim()}” yet.` : "No guides here yet."}</b> Try another word, or{" "}
                <a href="#callback">ask our team</a> and we’ll help you hire for it.
              </div>
            ) : !category ? (
              <>
                <div className="gh-grid gh-slide" ref={sliderRef} tabIndex={0} role="group" aria-label="Guides">
                  {cards(shown)}
                </div>
                <div className="gh-dots" aria-hidden="true">
                  {slider.pages > 1 &&
                    Array.from({ length: slider.pages }, (_, i) => <i key={i} className={i === slider.page ? "on" : ""} />)}
                </div>
              </>
            ) : hiring && !text && filter === "All" && general.length > 0 && byRole.length > 0 ? (
              <>
                <h3 className="gh-sub" style={{ marginTop: 0 }}>General hiring guides</h3>
                <div className="gh-grid">{cards(general)}</div>
                <h3 className="gh-sub">Hiring guides by role and tech stack</h3>
                <div className="gh-grid">{cards(byRole)}</div>
              </>
            ) : (
              <div className="gh-grid">{cards(shown)}</div>
            )}
          </div>
          {hiring && (
            <p className="gh-note">
              Role and stack guides come from the hiring guide on each hire page. Guides marked “Coming soon” are planned.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
