/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import type { CSSProperties } from "react";
import { href } from "@/lib/paths";

export default function FromProductLaunchToLongTermSection() {
  return (
    <div className="wrap hod-layout hod-layout--plain">
      {" "}
      <article className="hod-article">
        {" "}
        <section id="uses" className="hod-block">
          {" "}
          <h2>
            {"From product launch "}
            <span>
              to long-term scale.
            </span>
          </h2>
          {" "}
          <div className="hod-uses">
            {" "}
            <figure className="hod-use">
              <div className="hod-use-img">
                <img src={"https://images.unsplash.com/photo-1758873269013-d914addd5d3b?auto=format&fit=crop&w=700&q=80"} alt="Engineer presenting a product plan on a whiteboard" loading="lazy" decoding="async" />
                <span className="hod-use-out">
                  Build a product
                </span>
              </div>
              <figcaption>
                <small>
                  01
                </small>
                <b>
                  Launch a new product
                </b>
                <p>
                  Build a dedicated engineering team to accelerate MVP development or launch a new product line while your core team stays focused.
                </p>
              </figcaption>
            </figure>
            {" "}
            <figure className="hod-use">
              <div className="hod-use-img">
                <img src={"https://images.unsplash.com/photo-1632910121591-29e2484c0259?auto=format&fit=crop&w=700&q=80"} alt="Two engineers working on a platform at their computers" loading="lazy" decoding="async" />
                <span className="hod-use-out">
                  Own a workstream
                </span>
              </div>
              <figcaption>
                <small>
                  02
                </small>
                <b>
                  Extend product ownership
                </b>
                <p>
                  Establish a dedicated team around a specific platform, integration, application or engineering workstream, aligned with your technical direction.
                </p>
              </figcaption>
            </figure>
            {" "}
            <figure className="hod-use">
              <div className="hod-use-img">
                <img src={"https://images.unsplash.com/photo-1758873268695-1b55590e507a?auto=format&fit=crop&w=700&q=80"} alt="Team reviewing a system together on screen" loading="lazy" decoding="async" />
                <span className="hod-use-out">
                  Modernise
                </span>
              </div>
              <figcaption>
                <small>
                  03
                </small>
                <b>
                  Modernise legacy systems
                </b>
                <p>
                  Bring together the expertise needed to reduce technical debt, modernise infrastructure and evolve existing platforms without disrupting core delivery.
                </p>
              </figcaption>
            </figure>
            {" "}
            <figure className="hod-use">
              <div className="hod-use-img">
                <img src={"https://images.unsplash.com/photo-1723987251277-18fc0a1effd0?auto=format&fit=crop&w=700&q=80"} alt="Engineering team working on computers in an office" loading="lazy" decoding="async" />
                <span className="hod-use-out">
                  Scale delivery
                </span>
              </div>
              <figcaption>
                <small>
                  04
                </small>
                <b>
                  Scale engineering capacity
                </b>
                <p>
                  Build a stable, long-term extension of your engineering organisation that grows alongside your product and business priorities.
                </p>
              </figcaption>
            </figure>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section id="control" className="hod-block">
          {" "}
          <h2>
            {"Your team, "}
            <span>
              your roadmap, full visibility
            </span>
          </h2>
          {" "}
          <div className="hod-control">
            {" "}
            <ul className="hod-points">
              {" "}
              <li>
                <b>
                  Your product and priorities.
                </b>
                {" You own the backlog and set the goals."}
              </li>
              {" "}
              <li>
                <b>
                  Your tools and rituals.
                </b>
                {" Your Jira, GitHub, Slack, standups and demos."}
              </li>
              {" "}
              <li>
                <b>
                  A lead who answers to you.
                </b>
                {" Day-to-day coordination without losing control."}
              </li>
              {" "}
              <li>
                <b>
                  Visible delivery.
                </b>
                {" Sprint reports, velocity and monthly reviews."}
              </li>
              {" "}
              <li>
                <b>
                  Stable and scalable.
                </b>
                {" Add, swap or reduce roles with notice."}
              </li>
              {" "}
            </ul>
            {" "}
            <div className="hod-dash-stage">
              <div className="hod-dash" aria-label="Team delivery preview">
                {" "}
                <div className="hod-dash-head">
                  <b>
                    Team overview
                  </b>
                  <span>
                    Illustrative
                  </span>
                </div>
                {" "}
                <div className="hod-dash-person">
                  <span className="talent-avatar avatar-violet">
                    AK
                  </span>
                  <div>
                    <b>
                      Platform squad · 6 people
                    </b>
                    <small>
                      Sprint 9 · 2-week sprints
                    </small>
                  </div>
                  <i>
                    On track
                  </i>
                </div>
                {" "}
                <div className="hod-dash-bars" aria-hidden="true">
                  <div style={{ "--h": "78%" } as CSSProperties}>
                    <span>
                      S5
                    </span>
                  </div>
                  <div style={{ "--h": "84%" } as CSSProperties}>
                    <span>
                      S6
                    </span>
                  </div>
                  <div style={{ "--h": "90%" } as CSSProperties}>
                    <span>
                      S7
                    </span>
                  </div>
                  <div style={{ "--h": "96%" } as CSSProperties}>
                    <span>
                      S8
                    </span>
                  </div>
                  <div style={{ "--h": "100%" } as CSSProperties}>
                    <span>
                      S9
                    </span>
                  </div>
                </div>
                {" "}
                <div className="hod-dash-kpis">
                  <div>
                    <b>
                      38
                    </b>
                    <small>
                      story points
                    </small>
                  </div>
                  <div>
                    <b>
                      97%
                    </b>
                    <small>
                      sprint goal met
                    </small>
                  </div>
                  <div>
                    <b>
                      0
                    </b>
                    <small>
                      open P1 bugs
                    </small>
                  </div>
                </div>
                {" "}
                <div className="hod-dash-note">
                  ✦ Next monthly review with your talent partner: Tuesday
                </div>
                {" "}
              </div>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section id="pricing" className="hod-block">
          {" "}
          <h2>
            {"Pricing "}
            <span>
              {"& terms"}
            </span>
          </h2>
          {" "}
          <div className="hod-terms hod-terms--tiles">
            {" "}
            <div style={{ "--tint": "rgba(255,169,211,.30)" } as CSSProperties}>
              <small>
                Team pricing
              </small>
              <strong>
                $3,999
                <em>
                  /engineer
                </em>
              </strong>
              <p>
                Monthly starting price per engineer, for teams of three or more. Your quote depends on team size, roles and seniority.
              </p>
            </div>
            {" "}
            <div style={{ "--tint": "rgba(211,174,255,.32)" } as CSSProperties}>
              <small>
                Hiring fee
              </small>
              <strong>
                $0
              </strong>
              <p>
                No recruitment or setup fees for building the team.
              </p>
            </div>
            {" "}
            <div style={{ "--tint": "rgba(157,202,255,.34)" } as CSSProperties}>
              <small>
                Billing
              </small>
              <strong>
                1
                <em>
                  {" invoice"}
                </em>
              </strong>
              <p>
                One monthly invoice for the whole team.
              </p>
            </div>
            {" "}
            <div style={{ "--tint": "rgba(255,197,163,.38)" } as CSSProperties}>
              <small>
                Terms
              </small>
              <strong>
                Flexible
              </strong>
              <p>
                Scale monthly. Minimum term and notice: [confirm].
              </p>
            </div>
            {" "}
          </div>
          {" "}
          <div className="hod-covers">
            {" "}
            <h3>
              What your team price covers
            </h3>
            {" "}
            <p>
              One monthly price for the team. No placement, setup or platform fees on top.
            </p>
            {" "}
          </div>
          {" "}
          <div className="hod-included">
            {" "}
            <div className="hod-inc">
              <span>
                01
              </span>
              <b>
                {"Team design & sourcing"}
              </b>
              <p>
                Role plan and a vetted shortlist for every seat.
              </p>
            </div>
            {" "}
            <div className="hod-inc">
              <span>
                02
              </span>
              <b>
                {"Contracts & IP"}
              </b>
              <p>
                NDA and IP assignment to you, from day one.
              </p>
            </div>
            {" "}
            <div className="hod-inc">
              <span>
                03
              </span>
              <b>
                {"Payroll & compliance"}
              </b>
              <p>
                Local pay, taxes and labour law in 85+ countries.
              </p>
            </div>
            {" "}
            <div className="hod-inc">
              <span>
                04
              </span>
              <b>
                {"Team lead & reporting"}
              </b>
              <p>
                Coordination, sprint reports and monthly reviews.
              </p>
            </div>
            {" "}
            <div className="hod-inc">
              <span>
                05
              </span>
              <b>
                {"Retention & growth"}
              </b>
              <p>
                Engagement, training and career paths that keep people.
              </p>
            </div>
            {" "}
            <div className="hod-inc">
              <span>
                06
              </span>
              <b>
                Replacement
              </b>
              <p>
                Fast replacements with a knowledge handover.
              </p>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section id="compare" className="hod-block hod-band hod-band--top">
          {" "}
          <h2>
            {"Dedicated Teams vs "}
            <span>
              other models
            </span>
          </h2>
          {" "}
          <div className="rb-cmp">
            <div className="cmp-scroll">
              <div className="cmp-grid" role="group" aria-label="Dedicated Teams compared with other models" style={{ "--n": "2", "--r": "7" } as CSSProperties}>
                {" "}
                <div className="cmp-base-panel" aria-hidden="true" />
                <div className="cmp-rb-panel" aria-hidden="true" />
                {" "}
                <div className="cmp-head cmp-corner" />
                <div className="cmp-head">
                  <span className="cmp-name">
                    Hire on Demand
                  </span>
                </div>
                <div className="cmp-head">
                  <span className="cmp-name">
                    Hire Permanently
                  </span>
                </div>
                <div className="cmp-head cmp-rb">
                  <span className="cmp-name">
                    Dedicated Team
                  </span>
                </div>
                {" "}
                <div className="cmp-label">
                  Best for
                </div>
                <div className="cmp-cell">
                  Adding 1–5 specialists to your squads
                </div>
                <div className="cmp-cell">
                  Core roles on your own payroll
                </div>
                <div className="cmp-cell cmp-rb">
                  Owning a product or workstream long term
                </div>
                {" "}
                <div className="cmp-label">
                  Unit of work
                </div>
                <div className="cmp-cell">
                  Individual engineers
                </div>
                <div className="cmp-cell">
                  A full-time employee
                </div>
                <div className="cmp-cell cmp-rb">
                  A cross-functional team with a lead
                </div>
                {" "}
                <div className="cmp-label">
                  Who leads day to day
                </div>
                <div className="cmp-cell">
                  You
                </div>
                <div className="cmp-cell">
                  You
                </div>
                <div className="cmp-cell cmp-rb">
                  The team lead, with you
                </div>
                {" "}
                <div className="cmp-label">
                  Commitment
                </div>
                <div className="cmp-cell">
                  Hourly, part-time or full-time
                </div>
                <div className="cmp-cell">
                  Permanent
                </div>
                <div className="cmp-cell cmp-rb">
                  Multi-month
                </div>
                {" "}
                <div className="cmp-label">
                  Time to start
                </div>
                <div className="cmp-cell">
                  24 hours
                </div>
                <div className="cmp-cell">
                  Weeks, by notice period
                </div>
                <div className="cmp-cell cmp-rb">
                  2–3 weeks for the full team
                </div>
                {" "}
                <div className="cmp-label cmp-last">
                  Pricing
                </div>
                <div className="cmp-cell cmp-last">
                  Hourly, all-inclusive
                </div>
                <div className="cmp-cell cmp-last">
                  9% of annual gross base salary, one-time
                </div>
                <div className="cmp-cell cmp-rb cmp-last">
                  From $3,999/engineer/month
                </div>
                {" "}
              </div>
            </div>
          </div>
          {" "}
          <p className="hod-note">
            {"Need one or two specialists only? See "}
            <a href={href("/hire-on-demand/")}>
              Hire on Demand
            </a>
            .
          </p>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="hod-block hod-band hod-band--bottom">
          {" "}
          <h2>
            {"Dedicated team vs "}
            <span>
              agencies, freelancers and in-house
            </span>
          </h2>
          {" "}
          <div className="rb-cmp">
            <div className="cmp-scroll">
              <div className="cmp-grid" role="group" aria-label="RapidBrains compared with platforms and agencies" style={{ "--n": "3", "--r": "6" } as CSSProperties}>
                {" "}
                <div className="cmp-base-panel" aria-hidden="true" />
                <div className="cmp-rb-panel" aria-hidden="true" />
                {" "}
                <div className="cmp-head cmp-corner" />
                <div className="cmp-head">
                  <span className="cmp-name">
                    Outsourcing agency
                  </span>
                </div>
                <div className="cmp-head">
                  <span className="cmp-name">
                    Freelancers
                  </span>
                </div>
                <div className="cmp-head">
                  <span className="cmp-name">
                    In-house team
                  </span>
                </div>
                <div className="cmp-head cmp-rb">
                  <span className="cmp-name">
                    RapidBrains
                  </span>
                </div>
                {" "}
                <div className="cmp-label">
                  Who controls delivery
                </div>
                <div className="cmp-cell">
                  The agency
                </div>
                <div className="cmp-cell">
                  Each freelancer
                </div>
                <div className="cmp-cell">
                  You
                </div>
                <div className="cmp-cell cmp-rb">
                  You, with a team lead
                </div>
                {" "}
                <div className="cmp-label">
                  Works only on your product
                </div>
                <div className="cmp-cell">
                  Often shared
                </div>
                <div className="cmp-cell">
                  Rarely
                </div>
                <div className="cmp-cell">
                  Yes
                </div>
                <div className="cmp-cell cmp-rb">
                  Yes
                </div>
                {" "}
                <div className="cmp-label">
                  Time to a full team
                </div>
                <div className="cmp-cell">
                  4–8 weeks
                </div>
                <div className="cmp-cell">
                  You assemble it
                </div>
                <div className="cmp-cell">
                  3–6 months
                </div>
                <div className="cmp-cell cmp-rb">
                  2–3 weeks
                </div>
                {" "}
                <div className="cmp-label">
                  Knowledge retention
                </div>
                <div className="cmp-cell">
                  Leaves with the vendor
                </div>
                <div className="cmp-cell">
                  Low
                </div>
                <div className="cmp-cell">
                  High
                </div>
                <div className="cmp-cell cmp-rb">
                  High, with handovers
                </div>
                {" "}
                <div className="cmp-label cmp-last">
                  {"Payroll & compliance"}
                </div>
                <div className="cmp-cell cmp-last">
                  Vendor
                </div>
                <div className="cmp-cell cmp-last">
                  Your job
                </div>
                <div className="cmp-cell cmp-last">
                  Your job
                </div>
                <div className="cmp-cell cmp-rb cmp-last">
                  Handled in 85+ countries
                </div>
                {" "}
              </div>
            </div>
          </div>
          {" "}
          <p className="hod-note">
            General market comparison of common team-building options.
          </p>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="hod-block">
          {" "}
          <div className="hod-midcta">
            {" "}
            <img src={"https://images.unsplash.com/photo-1616587224026-668840f26916?auto=format&fit=crop&w=1600&q=80"} alt="Hiring expert in a consultation with a client" loading="lazy" decoding="async" />
            {" "}
            <div className="hod-midcta-copy">
              <span>
                Not sure what your team needs?
              </span>
              <h3>
                Talk to a team architect.
              </h3>
              <p>
                Tell us what you are building. We’ll propose roles, seniority and a budget in one 15-minute call.
              </p>
              <a className="btn" href="#callback">
                Book a 15-min call
              </a>
            </div>
            {" "}
          </div>
          {" "}
        </section>
        {" "}
        {" "}
        <section className="hod-block">
          {" "}
          <h2 className="hod-h2-sm">
            {"Security, compliance "}
            <span>
              {"& IP"}
            </span>
          </h2>
          {" "}
          <ul className="hod-sec-strip">
            {" "}
            <li>
              <b>
                Your code stays yours
              </b>
              <span>
                NDA and IP assignment for every member
              </span>
            </li>
            {" "}
            <li>
              <b>
                GDPR-aligned
              </b>
              <span>
                Data handled under GDPR, access you control
              </span>
            </li>
            {" "}
            <li>
              <b>
                Secure access
              </b>
              <span>
                Least-privilege, revoked on exit
              </span>
            </li>
            {" "}
            <li>
              <b>
                Local compliance
              </b>
              <span>
                Contracts, payroll and tax in 85+ countries
              </span>
            </li>
            {" "}
          </ul>
          {" "}
        </section>
        {" "}
      </article>
      {" "}
    </div>
  );
}
