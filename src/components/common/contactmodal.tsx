export default function ContactmodalSection() {
  return (
    <div className="modal" id="contactModal" role="dialog" aria-modal="true" aria-label="Request a call back">
      {" "}
      <form className="modal-box" id="contactForm">
        {" "}
        <button type="button" className="close" id="closeModal" aria-label="Close">
          ×
        </button>
        {" "}
        <h3>
          {"Let's build your team."}
        </h3>
        <p>
          Tell us a little about your hiring needs. Our team will get in touch.
        </p>
        {" "}
        <input name="name" required placeholder="Your name" />
        <input name="email" type="email" required placeholder="Work email" />
        <input name="role" placeholder="Role or skills you need" />
        <textarea name="details" placeholder="A little about your project (optional)" />
        {" "}
        <button className="btn" type="submit">
          Request a call back
        </button>
        {" "}
      </form>
      {" "}
    </div>
  );
}
