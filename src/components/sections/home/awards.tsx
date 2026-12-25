/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function AwardsSection() {
  return (
    <section id="awards" data-screen-label="Awards" className="aw-awards" aria-label="RapidBrains awards and recognition">
      {" "}
      <div className="aw-container">
        {" "}
        <div className="aw-heading">
          {" "}
          <div className="aw-heading-copy">
            {" "}
            <div className="aw-h1">
              Recognised for excellence.
              <br />
              <span>
                Trusted to deliver.
              </span>
            </div>
            {" "}
            <p>
              Achievements made throughout our 18+ years in the industry that reflects our commitment to quality, dependable delivery and outstanding technology talent hiring solutions.
            </p>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <div className="aw-logo-grid" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", columnGap: "clamp(36px,5vw,96px)", rowGap: "clamp(28px,3vw,56px)", maxWidth: "1200px", margin: "clamp(32px,3vw,56px) auto 0" }}>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/80c2186a.png")} alt="Clutch Top IT Services Firms 2021" style={{ display: "block", maxWidth: "100%", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/62db8e8c.webp")} alt="Crown Commercial Service Supplier" style={{ display: "block", maxWidth: "min(100%,clamp(150px,12.5vw,220px))", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/2f3e6513.png")} alt="The BIZZ Award, WorldCOB Texas" style={{ display: "block", maxWidth: "min(100%,clamp(150px,12.5vw,220px))", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/c4ff0c29.png")} alt="International Quality Crown Award" style={{ display: "block", maxWidth: "min(100%,clamp(150px,12.5vw,220px))", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/d6a7d263.png")} alt="Consultants Review Consultants of the Year 2015" style={{ display: "block", maxWidth: "min(100%,clamp(130px,10.5vw,185px))", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/967f966e.png")} alt="Citizens Integration Peace Society" style={{ display: "block", maxWidth: "100%", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
          <div style={{ flex: "0 0 calc((100% - 3*clamp(36px,5vw,96px))/4)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "clamp(70px,6vw,110px)" }}>
            <img src={asset("/assets/d6574138.png")} alt="International Achievers Conference" style={{ display: "block", maxWidth: "100%", maxHeight: "clamp(64px,5.5vw,104px)", width: "auto", height: "auto", objectFit: "contain" }} loading="lazy" decoding="async" />
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
