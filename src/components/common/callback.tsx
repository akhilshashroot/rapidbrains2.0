export default function CallbackSection() {
  return (
    <section id="callback" data-screen-label="Callback" style={{ position: "relative", padding: "clamp(20px,2vw,36px) 0 0", marginBottom: "0", fontFamily: "'Manrope',Arial,sans-serif" }}>
      {" "}
      <div style={{ position: "relative", width: "100%", margin: "0", borderRadius: "0", overflow: "hidden", border: "0", borderTop: "1px solid rgba(255,255,255,0.95)", background: "linear-gradient(115deg,#f1ecfb 0%,#f8f0f8 45%,#fcf1f3 70%,#fdf4ee 100%)" }}>
        {" "}
        <div style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "18px clamp(24px,3vw,48px)", maxWidth: "88vw", margin: "0 auto", padding: "clamp(22px,2.2vw,36px) 0" }}>
          {" "}
          <h2 style={{ margin: "0", flex: "0 1 auto", fontSize: "clamp(18px,1.4vw,26px)", fontWeight: "700", letterSpacing: "-0.02em", lineHeight: "1.2", color: "#111114" }}>
            Request a Call Back
          </h2>
          {" "}
          <div id="rbCbCard" style={{ flex: "1 1 640px", minWidth: "0", maxWidth: "1240px" }}>
            {" "}
            <form id="rbCbForm" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}>
              {" "}
              <input name="name" required placeholder="Name *" aria-label="Name" style={{ flex: "1 1 220px", minWidth: "0", height: "52px", padding: "0 18px", border: "0", borderRadius: "10px", outline: "none", background: "rgba(255,255,255,0.88)", boxShadow: "inset 0 0 0 1px #e8e6ee", color: "#111114", font: "400 15px 'Manrope',Arial,sans-serif" }} />
              {" "}
              <input name="phone" required type="tel" placeholder="Mobile number *" aria-label="Mobile number" style={{ flex: "1 1 220px", minWidth: "0", height: "52px", padding: "0 18px", border: "0", borderRadius: "10px", outline: "none", background: "rgba(255,255,255,0.88)", boxShadow: "inset 0 0 0 1px #e8e6ee", color: "#111114", font: "400 15px 'Manrope',Arial,sans-serif" }} />
              {" "}
              <input name="email" required type="email" placeholder="Work email *" aria-label="Work email" style={{ flex: "1 1 220px", minWidth: "0", height: "52px", padding: "0 18px", border: "0", borderRadius: "10px", outline: "none", background: "rgba(255,255,255,0.88)", boxShadow: "inset 0 0 0 1px #e8e6ee", color: "#111114", font: "400 15px 'Manrope',Arial,sans-serif" }} />
              {" "}
              <button type="submit" style={{ flex: "0 0 auto", height: "52px", padding: "0 26px", border: "0", borderRadius: "999px", background: "#111114", color: "#fff", font: "400 15px 'Manrope',Arial,sans-serif", cursor: "pointer", whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(17,17,20,0.18)" }}>
                Submit
              </button>
              {" "}
            </form>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
