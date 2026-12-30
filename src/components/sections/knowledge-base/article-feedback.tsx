"use client";

import { useState } from "react";
import { href } from "@/lib/paths";

/** "Was this article helpful?" The answer is not stored: there is no backend for it yet. */
export default function ArticleFeedback() {
  const [helpful, setHelpful] = useState<boolean>();
  return (
    <div className="gd-fb" role="status">
      {helpful === undefined ? (
        <>
          <span>Was this article helpful?</span>
          <button type="button" onClick={() => setHelpful(true)}>
            Yes
          </button>
          <button type="button" onClick={() => setHelpful(false)}>
            No
          </button>
        </>
      ) : helpful ? (
        <span>Thanks for letting us know.</span>
      ) : (
        <span>
          Thanks. Tell us what was missing on the <a href={href("/contact/")}>Contact</a> page.
        </span>
      )}
    </div>
  );
}
