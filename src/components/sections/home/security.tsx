/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function SecuritySection() {
  return (
    <section id="security" data-screen-label="Security" style={{ position: "relative", padding: "72px 24px", fontFamily: "'Manrope',Arial,sans-serif" }}>
      {" "}
      <div style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", borderRadius: "32px", overflow: "hidden", background: "radial-gradient(ellipse 45% 65% at 0% 100%,rgba(255,200,218,0.5),transparent 70%),radial-gradient(ellipse 45% 65% at 100% 100%,rgba(206,214,255,0.55),transparent 70%),#f7f6fa", boxShadow: "inset 0 0 0 1px #f0f0f3,0 8px 24px rgba(20,20,40,0.06)" }}>
        {" "}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,420px),1fr))", alignItems: "center", gap: "40px", padding: "clamp(32px,5vw,72px)" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
            {" "}
            <span style={{ fontSize: "12px", fontWeight: "700", letterSpacing: "0.22em", color: "#3a3a40" }}>
              {"DATA, CODE & IP PROTECTION"}
            </span>
            {" "}
            <h2 className="sec-h2" style={{ margin: "0", fontSize: "66px", fontWeight: "600", letterSpacing: "-.075em", lineHeight: "1.12", color: "#111114" }}>
              Hire Globally.
              <br />
              <span style={{ color: "#9a9a9e" }}>
                Stay Compliant.
              </span>
            </h2>
            {" "}
            <p style={{ margin: "0", maxWidth: "500px", fontSize: "17px", lineHeight: "1.6", color: "#85858b", textWrap: "pretty" }}>
              Compliance is built into every hire, contract and payment on RapidBrains, so you can scale your tech team across borders with secure offshore talent and full confidence.
            </p>
            {" "}
            <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", fontWeight: "700", color: "#111114" }}>
              One trusted partner, global scaling
            </p>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", maxWidth: "540px" }}>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                GDPR
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                UK GDPR
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                CPA
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                DPDP
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                HIPAA
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                Aligned with EU AI Act
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                EEOC
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                Illinois AEIA
              </span>
              <span style={{ padding: "9px 15px", borderRadius: "999px", fontSize: "13px", color: "#2a2a30", background: "#fff", boxShadow: "inset 0 0 0 1px #e6e6ea,0 6px 18px rgba(20,20,40,0.04)" }}>
                ISO 27001
              </span>
            </div>
            {" "}
          </div>
          {" "}
          <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
            {" "}
            <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", minHeight: "300px", borderRadius: "24px", overflow: "hidden", background: "#e9e9ee", boxShadow: "inset 0 0 0 1px #efedf3,0 20px 50px rgba(20,20,40,0.1)" }}>
              <img src={asset("/assets/842fb93e.webp")} alt="Glass office building reflecting a soft pink and peach sunset sky" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" decoding="async" />
            </div>
            {" "}
            <div style={{ position: "relative", zIndex: "3", width: "min(92%,540px)", marginTop: "-34px", padding: "16px 20px", borderRadius: "18px", background: "#fff", boxShadow: "0 18px 50px rgba(20,20,40,0.09)", display: "flex", alignItems: "flex-start", gap: "14px" }}>
              {" "}
              <span style={{ flex: "0 0 22px", width: "22px", height: "22px", marginTop: "1px", borderRadius: "50%", background: "#E5F4EC", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#1FA971" }} />
              </span>
              {" "}
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "14px", fontWeight: "400", color: "#111114" }}>
                  Protected across every engagement
                </span>
                <span style={{ fontSize: "13px", lineHeight: "1.55", color: "#4a4a52", textWrap: "pretty" }}>
                  Your code, data and IP stay protected, with GDPR compliance and strict confidentiality from talent onboarding to project delivery.
                </span>
              </div>
              {" "}
            </div>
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
