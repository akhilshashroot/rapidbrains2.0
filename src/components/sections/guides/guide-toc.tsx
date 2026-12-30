"use client";

import { useEffect, useState } from "react";

type Entry = { id: string; title: string };

/** The chapters next to a guide or a help article, with the one being read marked. */
export default function GuideToc({ entries, title = "In this guide" }: { entries: Entry[]; title?: string }) {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const px = (value: string) => parseFloat(value) || 0;
    let frame = 0;
    const update = () => {
      let reading = "";
      for (const { id } of entries) {
        const heading = document.getElementById(id);
        if (!heading) continue;
        // Where a click on the chapter's link stops: the two scroll offsets of the page's styles.
        const stop =
          px(getComputedStyle(document.documentElement).scrollPaddingTop) + px(getComputedStyle(heading).scrollMarginTop);
        if (heading.getBoundingClientRect().top <= Math.max(180, stop + 4)) reading = id;
      }
      setCurrent(reading);
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [entries]);

  return (
    <aside className="gd-side">
      <h4>{title}</h4>
      {entries.map(({ id, title: chapter }) => (
        <a key={id} href={`#${id}`} className={id === current ? "on" : undefined}>
          {chapter}
        </a>
      ))}
    </aside>
  );
}
