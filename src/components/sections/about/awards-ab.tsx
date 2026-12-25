/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function AwardsAbSection() {
  return (
    <section className="content-section ab-awards" id="awards-ab">
      {" "}
      <div className="wrap">
        {" "}
        <ul className="ab-aw">
          {" "}
          <li className="ab-aw-intro">
            <span className="eyebrow-small">
              {"AWARDS & RECOGNITION"}
            </span>
            <h2>
              {"Recognised for excellence. "}
              <span>
                Trusted to deliver.
              </span>
            </h2>
            <p>
              Awards earned by HashRoot, the company behind RapidBrains, over 18+ years of dependable delivery.
            </p>
            <strong>
              7
            </strong>
            <small>
              international recognitions
            </small>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/80c2186a.png")} alt="Clutch" loading="lazy" decoding="async" />
            </div>
            <em>
              2021
            </em>
            <b>
              Clutch
            </b>
            <span>
              Top 100 IT Services Firms in India
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/62db8e8c.webp")} alt="Crown Commercial Service" loading="lazy" decoding="async" />
            </div>
            <em>
              G-Cloud 12
            </em>
            <b>
              Crown Commercial Service
            </b>
            <span>
              Approved G-Cloud 12 supplier, UK
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/2f3e6513.png")} alt="The BIZZ Award" loading="lazy" decoding="async" />
            </div>
            <em>
              2019
            </em>
            <b>
              The BIZZ Award
            </b>
            <span>
              Business excellence, WorldCOB, Texas
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/c4ff0c29.png")} alt="International Quality Crown" loading="lazy" decoding="async" />
            </div>
            <em>
              Gold
            </em>
            <b>
              International Quality Crown
            </b>
            <span>
              Gold category, 27th IQC Convention, London
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/d6a7d263.png")} alt="Consultants Review" loading="lazy" decoding="async" />
            </div>
            <em>
              2015
            </em>
            <b>
              Consultants Review
            </b>
            <span>
              Consultant of the Year
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/967f966e.png")} alt="Citizens Integration Peace Society" loading="lazy" decoding="async" />
            </div>
            <em>
              2015
            </em>
            <b>
              Citizens Integration Peace Society
            </b>
            <span>
              International Gold Star Millennium Award, Bangkok
            </span>
          </li>
          {" "}
          <li className="ab-aw-c">
            <div className="ab-aw-logo">
              <img src={asset("/assets/d6574138.png")} alt="International Achievers Conference" loading="lazy" decoding="async" />
            </div>
            <em>
              Award
            </em>
            <b>
              International Achievers Conference
            </b>
            <span>
              Global Achievers Award for Business Excellence
            </span>
          </li>
          {" "}
        </ul>
        {" "}
      </div>
      {" "}
    </section>
  );
}
