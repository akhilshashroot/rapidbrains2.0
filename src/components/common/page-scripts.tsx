"use client";

import "@/styles/site/popup-forms.css";
import { useEffect } from "react";
import { PAGE_ROUTES, SCRIPT_ASSETS } from "@/constants/routes";
import {
  caseStudyImage,
  fetchCaseStudies,
  showImageCopy,
  type CaseStudyCard,
} from "@/lib/case-studies";
import { fetchVisitorTimezone, sendEnquiry } from "@/lib/enquiries";
import { fetchFaqs, type FaqCategory } from "@/lib/faqs";
import { fetchGuides } from "@/lib/guides";
import { fetchKnowledgeBase } from "@/lib/knowledge-base";
import { fetchMedia, showCoverCopy, type Media, type MediaKind } from "@/lib/media";
import { BASE_PATH } from "@/lib/paths";
import { prepareRecaptcha } from "@/lib/recaptcha";
import { fetchWhitepapers, requestWhitepaper, type Whitepaper } from "@/lib/whitepapers";

declare global {
  interface Window {
    rbReady: (callback: () => void) => void;
    rbUrl: (value: string) => string;
    rbGo: (url: string) => void;
    rbCaseStudies: () => Promise<CaseStudyCard[]>;
    rbFaqs: () => Promise<FaqCategory[]>;
    rbWhitepapers: () => Promise<Whitepaper[]>;
    rbRequestWhitepaper: typeof requestWhitepaper;
    rbSendEnquiry: typeof sendEnquiry;
    rbPrepareRecaptcha: typeof prepareRecaptcha;
    rbVisitorTimezone: typeof fetchVisitorTimezone;
    rbGuides: typeof fetchGuides;
    rbKnowledgeBase: typeof fetchKnowledgeBase;
    rbMedia: (kind: MediaKind) => Promise<Media[]>;
    rbCoverCopy: (image: HTMLImageElement) => void;
    rbCaseStudyImage: (url: string) => string;
    rbImageCopy: (image: HTMLImageElement) => void;
    rbScriptsStarted?: boolean;
  }
}

const URL_PATTERN = new RegExp(
  [...Object.keys(PAGE_ROUTES), ...Object.keys(SCRIPT_ASSETS)]
    .map((key) => key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|"),
  "g",
);

function rbUrl(value: string) {
  return value.replace(
    URL_PATTERN,
    (key) => BASE_PATH + (PAGE_ROUTES[key] ?? SCRIPT_ASSETS[key]),
  );
}

/** Runs the handlers that were inline attributes in the source markup. */
function bindInlineHandlers() {
  for (const name of ["click", "submit", "error"]) {
    const attribute = `data-rb-on${name}`;
    document.querySelectorAll(`[${attribute}]`).forEach((element) => {
      const handler = new Function("event", rbUrl(element.getAttribute(attribute)!));
      element.addEventListener(name, (event) => handler.call(element, event));
      // An image may have failed before this listener was attached.
      if (name === "error" && element instanceof HTMLImageElement) {
        if (element.complete && !element.naturalWidth) handler.call(element);
      }
    });
  }
}

/**
 * A form that no page script handles would otherwise reload the page with what
 * the visitor typed in the URL. Such forms have no backend yet.
 */
function preventUnhandledSubmit(event: SubmitEvent) {
  if (event.defaultPrevented) return;
  event.preventDefault();
  const form = event.target as HTMLFormElement;
  form.closest(".modal")?.classList.remove("open");
  form.reset();
}

function scrollToHash() {
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  window.scrollTo(0, target.getBoundingClientRect().top + window.scrollY - 110);
}

/**
 * Loads the page's vanilla scripts, in order, once React has hydrated so their
 * DOM changes cannot cause hydration mismatches. Every navigation is a full
 * page load, so each script runs once per document.
 */
export default function PageScripts({ scripts }: { scripts: string[] }) {
  useEffect(() => {
    if (window.rbScriptsStarted) return;
    window.rbScriptsStarted = true;

    const queue: (() => void)[] = [];
    window.rbReady = (callback) => void queue.push(callback);
    window.rbUrl = rbUrl;
    window.rbGo = (url) => window.location.assign(rbUrl(url));
    window.rbCaseStudies = fetchCaseStudies;
    window.rbFaqs = fetchFaqs;
    window.rbGuides = fetchGuides;
    window.rbKnowledgeBase = fetchKnowledgeBase;
    window.rbMedia = fetchMedia;
    window.rbWhitepapers = fetchWhitepapers;
    window.rbRequestWhitepaper = requestWhitepaper;
    window.rbSendEnquiry = sendEnquiry;
    window.rbPrepareRecaptcha = prepareRecaptcha;
    window.rbVisitorTimezone = fetchVisitorTimezone;
    window.rbCoverCopy = showCoverCopy;
    window.rbCaseStudyImage = caseStudyImage;
    window.rbImageCopy = showImageCopy;
    bindInlineHandlers();
    // On window, so it runs after every handler on the form or document.
    window.addEventListener("submit", preventUnhandledSubmit);

    // The currency switch comes after the page's own scripts: it converts what they wrote in dollars.
    const sources = [...scripts, "/js/currency.js", "/js/forms.js"];
    let pending = sources.length;
    const done = () => {
      if (--pending) return;
      window.rbReady = (callback) => callback();
      queue.forEach((callback) => callback());
      document.documentElement.classList.add("rb-ready");
      // Scripts that wait for "load" would miss it if it already fired.
      if (document.readyState === "complete") window.dispatchEvent(new Event("load"));
      if (location.hash) setTimeout(scrollToHash, 250);
    };

    for (const src of sources) {
      const script = document.createElement("script");
      script.src = BASE_PATH + src;
      script.async = false;
      script.onload = done;
      script.onerror = done;
      document.body.appendChild(script);
    }
  }, [scripts]);

  return null;
}
