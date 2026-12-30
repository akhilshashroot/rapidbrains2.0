"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    // No backend yet: confirm and clear, as the other forms do.
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit}>
      <label>
        First name *
        <input name="name" required autoComplete="given-name" />
      </label>
      <label>
        Last name *
        <input name="surname" required autoComplete="family-name" />
      </label>
      <label className="full">
        Email *
        <input name="email" type="email" required autoComplete="email" />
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
        <textarea name="message" required />
      </label>
      <button type="submit">Send message</button>
      <p className={sent ? "ct-ok show" : "ct-ok"} role="status">
        {sent && "Thank you. Your message has been recorded in this demo."}
      </p>
    </form>
  );
}
