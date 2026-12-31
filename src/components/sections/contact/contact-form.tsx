"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendEnquiry } from "@/lib/enquiries";
import { prepareRecaptcha } from "@/lib/recaptcha";

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const locked = useRef(false); // at once, while `sending` only changes with the next render
  const [notice, setNotice] = useState("");

  useEffect(() => {
    prepareRecaptcha().catch(() => {}); // sending the form tries again and shows the error
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setNotice("");
    try {
      await sendEnquiry("contact", fields, () => {
        locked.current = true;
        setSending(true);
      });
      form.reset();
      setNotice("Thank you. We have received your message and sent you a confirmation by email.");
    } catch (error) {
      setNotice((error as Error).message);
    }
    locked.current = false;
    setSending(false);
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        First name *
        <input name="name" required maxLength={100} autoComplete="given-name" />
      </label>
      <label>
        Last name *
        <input name="surname" required maxLength={100} autoComplete="family-name" />
      </label>
      <label className="full">
        Email *
        <input name="email" type="email" required maxLength={191} autoComplete="email" />
      </label>
      <label className="full">
        Department *
        <select name="department" required defaultValue="">
          <option value="">Select a department</option>
          <option>Sales</option>
          <option>Marketing</option>
          <option>Customer Support</option>
        </select>
      </label>
      <label className="full">
        Message *
        <textarea name="message" required maxLength={5000} />
      </label>
      <button type="submit" disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>
      <p className={notice ? "ct-ok show" : "ct-ok"} role="status">
        {notice}
      </p>
    </form>
  );
}
