"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import "@/styles/contact-popup.css";

/**
 * "Request a call back" popup for the "Find Talent" button and other #contact
 * links, on pages that do not already contain the popup in their markup.
 */
export default function ContactPopup() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest<HTMLElement>('a[href="#contact"]');
      // Leave "open in a new tab" clicks alone.
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
      // Otherwise the open mobile menu stays on top of the popup.
      link.closest("nav")?.classList.remove("open");
      // Pages with their own popup handle these links themselves.
      if (document.getElementById("contactModal")) return;
      event.preventDefault();
      event.stopPropagation();
      opener.current = link;
      setOpen(true);
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    const link = opener.current;
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      link?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // No backend yet: confirm and close, as on the homepage.
    event.preventDefault();
    setOpen(false);
    setToast(true);
  }

  if (!open && !toast) return null;

  return createPortal(
    <>
      {open && (
        <div
          className="rb-contact"
          role="dialog"
          aria-modal="true"
          aria-label="Request a call back"
          onClick={(event) => event.target === event.currentTarget && setOpen(false)}
        >
          <form className="rb-contact-box" onSubmit={onSubmit}>
            <button
              type="button"
              className="rb-contact-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
            <h3>{"Let's build your team."}</h3>
            <p>Tell us a little about your hiring needs. Our team will get in touch.</p>
            <input name="name" required placeholder="Your name" aria-label="Your name" autoFocus />
            <input name="email" type="email" required placeholder="Work email" aria-label="Work email" />
            <input name="role" placeholder="Role or skills you need" aria-label="Role or skills you need" />
            <textarea
              name="details"
              placeholder="A little about your project (optional)"
              aria-label="About your project"
            />
            <button className="rb-contact-submit" type="submit">
              Request a call back
            </button>
          </form>
        </div>
      )}
      {toast && (
        <div className="rb-contact-toast" role="status">
          Thanks — your request has been noted in this demo.
        </div>
      )}
    </>,
    document.body,
  );
}
