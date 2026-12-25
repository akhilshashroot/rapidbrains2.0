export default function CapabilitiesSection() {
  return (
    <section className="content-section lx-sec" id="capabilities">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Everything that runs "}
              <span className="muted-word">
                behind a shortlist.
              </span>
            </h2>
          </div>
          <p>
            Built and maintained in-house by our engineering team, and improved with every role we fill.
          </p>
        </div>
        {" "}
        <div className="cx-bento">
          {" "}
          <div className="cx c-a">
            <div className="cx-t">
              <em>
                01
              </em>
              <b>
                Resume intelligence
              </b>
              <p>
                Reads PDF and Word resumes, confirms each one is really a resume, and builds a structured profile with a completeness score.
              </p>
            </div>
            {" "}
            <div className="cx-v cx-parse">
              <div className="cx-doc">
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <span className="cx-arr">
                →
              </span>
              <dl>
                <div>
                  <dt>
                    Name
                  </dt>
                  <dd>
                    Arjun K.
                  </dd>
                </div>
                <div>
                  <dt>
                    Role
                  </dt>
                  <dd>
                    Senior Frontend
                  </dd>
                </div>
                <div>
                  <dt>
                    Experience
                  </dt>
                  <dd>
                    7 years
                  </dd>
                </div>
                <div>
                  <dt>
                    Skills
                  </dt>
                  <dd>
                    React · AWS · TS
                  </dd>
                </div>
                <div>
                  <dt>
                    Completeness
                  </dt>
                  <dd>
                    0.92
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          {" "}
          <div className="cx c-b">
            <div className="cx-t">
              <em>
                02
              </em>
              <b>
                One RapidBrains format
              </b>
              <p>
                Every resume is rebuilt into the same clean profile, so you compare like for like.
              </p>
            </div>
            {" "}
            <div className="cx-v cx-stack">
              <span />
              <span />
              <span className="top">
                <b>
                  RapidBrains
                </b>
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
          {" "}
          <div className="cx c-c">
            <div className="cx-t">
              <em>
                03
              </em>
              <b>
                No duplicates
              </b>
              <p>
                Each file gets a unique fingerprint, so the same resume is never presented twice.
              </p>
            </div>
            {" "}
            <div className="cx-v cx-hash">
              <code>
                a3f9…7c21
              </code>
              <code className="dup">
                {"a3f9…7c21 "}
                <small>
                  skipped
                </small>
              </code>
            </div>
          </div>
          {" "}
          <div className="cx c-d">
            <div className="cx-t">
              <em>
                04
              </em>
              <b>
                Inbox to profile
              </b>
              <p>
                Resumes sent by email are detected, verified and parsed automatically.
              </p>
            </div>
            {" "}
            <div className="cx-v cx-mail">
              <div>
                <b>
                  cv_riya.docx
                </b>
                <small>
                  Resume · parsed
                </small>
              </div>
              <div className="no">
                <b>
                  invoice.pdf
                </b>
                <small>
                  Not a resume · ignored
                </small>
              </div>
            </div>
          </div>
          {" "}
          <div className="cx c-e">
            <div className="cx-t">
              <em>
                05
              </em>
              <b>
                Beyond our own pool
              </b>
              <p>
                When the right person isn’t in our network yet, Lens builds targeted searches across public professional and developer profiles.
              </p>
            </div>
            {" "}
            <div className="cx-v cx-bool">
              <code>
                {"(\"React Engineer\" OR \"Frontend Engineer\") AND AWS NOT intern"}
              </code>
            </div>
          </div>
          {" "}
          <div className="cx c-f">
            <div className="cx-t">
              <em>
                06
              </em>
              <b>
                Recruiter AI assistant
              </b>
              <p>
                Our recruiters ask Lens questions in plain English, compare candidates side by side and pick up searches where they left off.
              </p>
              <div className="cx-asks">
                <span>
                  “How many Java developers do we have?”
                </span>
                <span>
                  “Show the last results again”
                </span>
              </div>
            </div>
            {" "}
            <div className="cx-v cx-ai">
              {" "}
              <div className="cx-ai-top">
                <span className="lx-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <b>
                  Lens assistant
                </b>
                <small>
                  Sample
                </small>
              </div>
              {" "}
              <p className="cx-q">
                Compare Arjun and Riya for the Senior React role
              </p>
              {" "}
              <div className="cx-a">
                <span className="cx-a-ic">
                  L
                </span>
                <div>
                  {" "}
                  <p>
                    Both are strong in React. Arjun has deeper AWS; Riya has led a team.
                  </p>
                  {" "}
                  <table className="cx-cmp">
                    <thead>
                      <tr>
                        <th />
                        <th>
                          Arjun K.
                        </th>
                        <th>
                          Riya S.
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th>
                          Match score
                        </th>
                        <td>
                          <b>
                            94
                          </b>
                        </td>
                        <td>
                          <b>
                            91
                          </b>
                        </td>
                      </tr>
                      <tr>
                        <th>
                          AWS
                        </th>
                        <td>
                          Production, 4 yrs
                        </td>
                        <td>
                          Basic
                        </td>
                      </tr>
                      <tr>
                        <th>
                          Leadership
                        </th>
                        <td>
                          Mentoring
                        </td>
                        <td>
                          Led team of 6
                        </td>
                      </tr>
                      <tr>
                        <th>
                          Notice
                        </th>
                        <td>
                          2 weeks
                        </td>
                        <td>
                          Immediate
                        </td>
                      </tr>
                    </tbody>
                  </table>
                  {" "}
                </div>
              </div>
              {" "}
            </div>
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
