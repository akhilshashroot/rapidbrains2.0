/* eslint-disable @next/next/no-img-element -- static export serves images unoptimized */
import { asset } from "@/lib/paths";

export default function PopularSection() {
  return (
    <section className="content-section dc-popular" id="popular">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Most hired "}
              <span className="muted-word">
                technologies.
              </span>
            </h2>
          </div>
          <p>
            Talent counts and starting rates update as our network grows. Click a technology to see profiles, rates and interview questions.
          </p>
        </div>
        {" "}
        <div className="hod-chips dc-chips" id="dcChips">
          <button className="on" data-c="all">
            All
          </button>
          <button data-c="Frontend">
            Frontend
          </button>
          <button data-c="Backend">
            Backend
          </button>
          <button data-c="Mobile">
            Mobile
          </button>
          <button data-c={"AI & Data"}>
            {"AI & Data"}
          </button>
          <button data-c={"Cloud & DevOps"}>
            {"Cloud & DevOps"}
          </button>
          <button data-c={"QA & Testing"}>
            {"QA & Testing"}
          </button>
          <button data-c="Platforms">
            Platforms
          </button>
        </div>
        {" "}
        <div className="dc-grid" id="dcGrid">
          <a className="dc-card" href="#" data-cat="Frontend" data-name="react">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/4f81f37c.svg")} alt="React logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                228 available now
              </span>
            </div>
            <b>
              React
            </b>
            <small>
              Frontend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  41.2k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Backend" data-name="python">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/71374043.svg")} alt="Python logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                290 available now
              </span>
            </div>
            <b>
              Python
            </b>
            <small>
              Backend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  52.3k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Backend" data-name="node.js">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSJ1cmwoI2EpIiBkPSJNNjYuOTU4LjgyNWE2LjA3IDYuMDcgMCAwIDAtNi4wMzUgMEwxMS4xMDMgMjkuNzZjLTEuODk1IDEuMDcyLTIuOTYgMy4wOTUtMi45NiA1LjI0djU3Ljk4OGMwIDIuMTQzIDEuMTgzIDQuMTY3IDIuOTU4IDUuMjRsNDkuODIgMjguOTM0YTYuMDcgNi4wNyAwIDAgMCA2LjAzNiAwbDQ5LjgyLTI4LjkzNWMxLjg5NC0xLjA3MiAyLjk1OC0zLjA5NiAyLjk1OC01LjI0VjM1YzAtMi4xNDQtMS4xODMtNC4xNjctMi45NTgtNS4yNHoiLz48cGF0aCBmaWxsPSJ1cmwoI2IpIiBkPSJNMTE2Ljg5NyAyOS43NiA2Ni44NDEuODI1QTguMTYxIDguMTYxIDAgMCAwIDY1LjMwMi4yM0w5LjIxIDk2Ljc5OGE2LjI1MSA2LjI1MSAwIDAgMCAxLjY1NyAxLjQzbDUwLjA1NyAyOC45MzRjMS40Mi44MzMgMy4wNzYgMS4wNzIgNC42MTUuNTk1bDUyLjY2LTk2LjkyNWEzLjcwMiAzLjcwMiAwIDAgMC0xLjMwMi0xLjA3MnoiLz48cGF0aCBmaWxsPSJ1cmwoI2MpIiBkPSJNMTE2Ljg5OCA5OC4yMjVjMS40Mi0uODMzIDIuNDg1LTIuMjYyIDIuOTU4LTMuODFMNjUuMDY2LjEwOGMtMS40Mi0uMjM4LTIuOTU5LS4xMTktNC4yNi43MTVMMTEuMTA0IDI5LjYzOWw1My42MDYgOTguMzU1Yy43MS0uMTIgMS41NC0uMzU4IDIuMjUtLjcxNXoiLz48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImEiIHgxPSIzNC41MTMiIHgyPSIyNy4xNTciIHkxPSIxNS41MzUiIHkyPSIzMC40NDgiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEyOS4yNDIgLTczLjcxNSkgc2NhbGUoNi4xODUyMykiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBzdG9wLWNvbG9yPSIjM0Y4NzNGIi8+PHN0b3Agb2Zmc2V0PSIuMzMiIHN0b3AtY29sb3I9IiMzRjhCM0QiLz48c3RvcCBvZmZzZXQ9Ii42MzciIHN0b3AtY29sb3I9IiMzRTk2MzgiLz48c3RvcCBvZmZzZXQ9Ii45MzQiIHN0b3AtY29sb3I9IiMzREE5MkUiLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMzREFFMkIiLz48L2xpbmVhckdyYWRpZW50PjxsaW5lYXJHcmFkaWVudCBpZD0iYiIgeDE9IjMwLjAwOSIgeDI9IjUwLjUzMyIgeTE9IjIzLjM1OSIgeTI9IjguMjg4IiBncmFkaWVudFRyYW5zZm9ybT0idHJhbnNsYXRlKC0xMjkuMjQyIC03My43MTUpIHNjYWxlKDYuMTg1MjMpIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHN0b3Agb2Zmc2V0PSIuMTM4IiBzdG9wLWNvbG9yPSIjM0Y4NzNGIi8+PHN0b3Agb2Zmc2V0PSIuNDAyIiBzdG9wLWNvbG9yPSIjNTJBMDQ0Ii8+PHN0b3Agb2Zmc2V0PSIuNzEzIiBzdG9wLWNvbG9yPSIjNjRCNzQ5Ii8+PHN0b3Agb2Zmc2V0PSIuOTA4IiBzdG9wLWNvbG9yPSIjNkFCRjRCIi8+PC9saW5lYXJHcmFkaWVudD48bGluZWFyR3JhZGllbnQgaWQ9ImMiIHgxPSIyMS45MTciIHgyPSI0MC41NTUiIHkxPSIyMi4yNjEiIHkyPSIyMi4yNjEiIGdyYWRpZW50VHJhbnNmb3JtPSJ0cmFuc2xhdGUoLTEyOS4yNDIgLTczLjcxNSkgc2NhbGUoNi4xODUyMykiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj48c3RvcCBvZmZzZXQ9Ii4wOTIiIHN0b3AtY29sb3I9IiM2QUJGNEIiLz48c3RvcCBvZmZzZXQ9Ii4yODciIHN0b3AtY29sb3I9IiM2NEI3NDkiLz48c3RvcCBvZmZzZXQ9Ii41OTgiIHN0b3AtY29sb3I9IiM1MkEwNDQiLz48c3RvcCBvZmZzZXQ9Ii44NjIiIHN0b3AtY29sb3I9IiMzRjg3M0YiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48L3N2Zz4K" alt="Node.js logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                213 available now
              </span>
            </div>
            <b>
              Node.js
            </b>
            <small>
              Backend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  38.4k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Backend" data-name="java">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48cGF0aCBmaWxsPSIjMDA3NEJEIiBkPSJNNDcuNjE3IDk4LjEycy00Ljc2NyAyLjc3NCAzLjM5NyAzLjcxYzkuODkyIDEuMTMgMTQuOTQ3Ljk2OCAyNS44NDUtMS4wOTIgMCAwIDIuODcxIDEuNzk1IDYuODczIDMuMzUxLTI0LjQzOSAxMC40Ny01NS4zMDgtLjYwNy0zNi4xMTUtNS45Njl6bS0yLjk4OC0xMy42NjVzLTUuMzQ4IDMuOTU5IDIuODIzIDQuODA1YzEwLjU2NyAxLjA5MSAxOC45MSAxLjE4IDMzLjM1NC0xLjYgMCAwIDEuOTkzIDIuMDI1IDUuMTMyIDMuMTMxLTI5LjU0MiA4LjY0LTYyLjQ0Ni42OC00MS4zMDktNi4zMzZ6Ii8+PHBhdGggZmlsbD0iI0VBMkQyRSIgZD0iTTY5LjgwMiA2MS4yNzFjNi4wMjUgNi45MzUtMS41OCAxMy4xNy0xLjU4IDEzLjE3czE1LjI4OS03Ljg5MSA4LjI2OS0xNy43NzdjLTYuNTU5LTkuMjE1LTExLjU4Ny0xMy43OTIgMTUuNjM1LTI5LjU4IDAgLjAwMS00Mi43MzEgMTAuNjctMjIuMzI0IDM0LjE4N3oiLz48cGF0aCBmaWxsPSIjMDA3NEJEIiBkPSJNMTAyLjEyMyAxMDguMjI5czMuNTI5IDIuOTEtMy44ODggNS4xNTljLTE0LjEwMiA0LjI3Mi01OC43MDYgNS41Ni03MS4wOTQuMTcxLTQuNDUxLTEuOTM4IDMuODk5LTQuNjI1IDYuNTI2LTUuMTkyIDIuNzM5LS41OTMgNC4zMDMtLjQ4NSA0LjMwMy0uNDg1LTQuOTUzLTMuNDg3LTMyLjAxMyA2Ljg1LTEzLjc0MyA5LjgxNSA0OS44MjEgOC4wNzYgOTAuODE3LTMuNjM3IDc3Ljg5Ni05LjQ2OHpNNDkuOTEyIDcwLjI5NHMtMjIuNjg2IDUuMzg5LTguMDMzIDcuMzQ4YzYuMTg4LjgyOCAxOC41MTguNjM4IDMwLjAxMS0uMzI2IDkuMzktLjc4OSAxOC44MTMtMi40NzQgMTguODEzLTIuNDc0cy0zLjMwOCAxLjQxOS01LjcwNCAzLjA1M2MtMjMuMDQyIDYuMDYxLTY3LjU0NCAzLjIzOC01NC43MzEtMi45NTggMTAuODMyLTUuMjM5IDE5LjY0NC00LjY0MyAxOS42NDQtNC42NDN6bTQwLjY5NyAyMi43NDdjMjMuNDIxLTEyLjE2NyAxMi41OTEtMjMuODYgNS4wMzItMjIuMjg1LTEuODQ4LjM4NS0yLjY3Ny43Mi0yLjY3Ny43MnMuNjg4LTEuMDc5IDItMS41NDNjMTQuOTUzLTUuMjU1IDI2LjQ1MSAxNS41MDMtNC44MjMgMjMuNzI1IDAtLjAwMi4zNTktLjMyNy40NjgtLjYxN3oiLz48cGF0aCBmaWxsPSIjRUEyRDJFIiBkPSJNNzYuNDkxIDEuNTg3Uzg5LjQ1OSAxNC41NjMgNjQuMTg4IDM0LjUxYy0yMC4yNjYgMTYuMDA2LTQuNjIxIDI1LjEzLS4wMDcgMzUuNTU5LTExLjgzMS0xMC42NzMtMjAuNTA5LTIwLjA3LTE0LjY4OC0yOC44MTVDNTguMDQxIDI4LjQyIDgxLjcyMiAyMi4xOTUgNzYuNDkxIDEuNTg3eiIvPjxwYXRoIGZpbGw9IiMwMDc0QkQiIGQ9Ik01Mi4yMTQgMTI2LjAyMWMyMi40NzYgMS40MzcgNTctLjggNTcuODE3LTExLjQzNiAwIDAtMS41NzEgNC4wMzItMTguNTc3IDcuMjMxLTE5LjE4NiAzLjYxMi00Mi44NTQgMy4xOTEtNTYuODg3Ljg3NCAwIC4wMDEgMi44NzUgMi4zODEgMTcuNjQ3IDMuMzMxeiIvPjwvc3ZnPg==" alt="Java logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                261 available now
              </span>
            </div>
            <b>
              Java
            </b>
            <small>
              Backend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  47.1k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Cloud & DevOps"} data-name="aws">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/5e42e264.svg")} alt="AWS logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                153 available now
              </span>
            </div>
            <b>
              AWS
            </b>
            <small>
              {"Cloud & DevOps"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  27.6k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"AI & Data"} data-name={"llms & genai"}>
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-label="AI">
                  <defs>
                    <linearGradient id="dcAiG" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#9420FB" />
                      <stop offset=".6" stopColor="#E527C5" />
                      <stop offset="1" stopColor="#FF8A3D" />
                    </linearGradient>
                  </defs>
                  <path fill="url(#dcAiG)" d="M12 2.5c.4 0 .7.3.8.6l1.3 4.6a3 3 0 0 0 2.1 2.1l4.6 1.3c.8.2.8 1.4 0 1.6l-4.6 1.3a3 3 0 0 0-2.1 2.1l-1.3 4.6c-.2.8-1.4.8-1.6 0l-1.3-4.6a3 3 0 0 0-2.1-2.1l-4.6-1.3c-.8-.2-.8-1.4 0-1.6l4.6-1.3a3 3 0 0 0 2.1-2.1l1.3-4.6c.1-.3.4-.6.8-.6z" />
                </svg>
              </span>
              <span className="dc-live">
                <i />
                43 available now
              </span>
            </div>
            <b>
              {"LLMs & GenAI"}
            </b>
            <small>
              {"AI & Data"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  7.9k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Mobile" data-name="react native">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/4f81f37c.svg")} alt="React Native logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                82 available now
              </span>
            </div>
            <b>
              React Native
            </b>
            <small>
              Mobile
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  14.8k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Backend" data-name=".net">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/58deed97.svg")} alt=".NET logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                163 available now
              </span>
            </div>
            <b>
              .NET
            </b>
            <small>
              Backend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  29.5k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Frontend" data-name="angular">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src="data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIiB2aWV3Qm94PSIwIDAgMTI4IDEyOCIgdmVyc2lvbj0iMS4xIj4KICA8ZyBpZD0ic3VyZmFjZTEiPgogICAgPHBhdGggc3R5bGU9IiBzdHJva2U6bm9uZTtmaWxsLXJ1bGU6bm9uemVybztmaWxsOnJnYig4Ni42NjY2NjclLDAlLDE5LjIxNTY4NiUpO2ZpbGwtb3BhY2l0eToxOyIgZD0iTSA2NCAxNS4zNTkzNzUgTCAxNi4zMzIwMzEgMzIuMzU5Mzc1IEwgMjMuNjAxNTYyIDk1LjM4NjcxOSBMIDY0IDExNy43NjE3MTkgTCAxMDQuMzk4NDM4IDk1LjM4NjcxOSBMIDExMS42Njc5NjkgMzIuMzU5Mzc1IFogTSA2NCAxNS4zNTkzNzUgIi8+CiAgICA8cGF0aCBzdHlsZT0iIHN0cm9rZTpub25lO2ZpbGwtcnVsZTpub256ZXJvO2ZpbGw6cmdiKDc2LjQ3MDU4OCUsMCUsMTguNDMxMzczJSk7ZmlsbC1vcGFjaXR5OjE7IiBkPSJNIDY0IDE1LjM1OTM3NSBMIDY0IDI2LjcyNjU2MiBMIDY0IDI2LjY3NTc4MSBMIDY0IDExNy43NjE3MTkgTCAxMDQuMzk4NDM4IDk1LjM4NjcxOSBMIDExMS42Njc5NjkgMzIuMzU5Mzc1IFogTSA2NCAxNS4zNTkzNzUgIi8+CiAgICA8cGF0aCBzdHlsZT0iIHN0cm9rZTpub25lO2ZpbGwtcnVsZTpub256ZXJvO2ZpbGw6cmdiKDEwMCUsMTAwJSwxMDAlKTtmaWxsLW9wYWNpdHk6MTsiIGQ9Ik0gNjQgMjYuNjc1NzgxIEwgMzQuMjAzMTI1IDkzLjQ5MjE4OCBMIDQ1LjMxMjUgOTMuNDkyMTg4IEwgNTEuMzAwNzgxIDc4LjUzOTA2MiBMIDc2LjU5Mzc1IDc4LjUzOTA2MiBMIDgyLjU4NTkzOCA5My40OTIxODggTCA5My42OTUzMTIgOTMuNDkyMTg4IFogTSA3Mi43MDMxMjUgNjkuMzI0MjE5IEwgNTUuMjk2ODc1IDY5LjMyNDIxOSBMIDY0IDQ4LjM4MjgxMiBaIE0gNzIuNzAzMTI1IDY5LjMyNDIxOSAiLz4KICA8L2c+Cjwvc3ZnPgo=" alt="Angular logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                103 available now
              </span>
            </div>
            <b>
              Angular
            </b>
            <small>
              Frontend
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  18.6k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Mobile" data-name="flutter">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjggMTI4Ij48ZyBmaWxsPSIjM0ZCNkQzIj48cGF0aCBkPSJNMTIuMyA2NC4yTDc2LjMgMGgzOS40TDMyLjEgODMuNnpNNzYuMyAxMjhoMzkuNEw4MS42IDkzLjlsMzQuMS0zNC44SDc2LjNMNDIuMiA5My41eiIvPjwvZz48cGF0aCBmaWxsPSIjMjdBQUNEIiBkPSJNODEuNiA5My45bC0yMC0yMC0xOS40IDE5LjYgMTkuNCAxOS42eiIvPjxwYXRoIGZpbGw9IiMxOTU5OUEiIGQ9Ik0xMTUuNyAxMjhMODEuNiA5My45bC0yMCAxOS4yTDc2LjMgMTI4eiIvPjxsaW5lYXJHcmFkaWVudCBpZD0iZmx1dHRlci1vcmlnaW5hbC1hIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjU5LjM2NSIgeTE9IjExNi4zNiIgeDI9Ijg2LjgyNSIgeTI9Ijk5LjM5OSI+PHN0b3Agb2Zmc2V0PSIwIiBzdG9wLWNvbG9yPSIjMWI0ZTk0Ii8+PHN0b3Agb2Zmc2V0PSIuNjMiIHN0b3AtY29sb3I9IiMxYTU0OTciLz48c3RvcCBvZmZzZXQ9IjEiIHN0b3AtY29sb3I9IiMxOTVhOWIiLz48L2xpbmVhckdyYWRpZW50PjxwYXRoIGZpbGw9InVybCgjZmx1dHRlci1vcmlnaW5hbC1hKSIgZD0iTTYxLjYgMTEzLjFsMzAuOC04LjQtMTAuOC0xMC44eiIvPjwvc3ZnPg==" alt="Flutter logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                73 available now
              </span>
            </div>
            <b>
              Flutter
            </b>
            <small>
              Mobile
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  13.2k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat={"Cloud & DevOps"} data-name="kubernetes">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/b0960998.svg")} alt="Kubernetes logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                63 available now
              </span>
            </div>
            <b>
              Kubernetes
            </b>
            <small>
              {"Cloud & DevOps"}
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  11.4k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
          <a className="dc-card" href="#" data-cat="Platforms" data-name="salesforce">
            <div className="dc-card-top">
              <span className="dc-mono dc-mono--logo">
                <img src={asset("/assets/06e5c730.svg")} alt="Salesforce logo" loading="lazy" decoding="async" />
              </span>
              <span className="dc-live">
                <i />
                60 available now
              </span>
            </div>
            <b>
              Salesforce
            </b>
            <small>
              Platforms
            </small>
            <div className="dc-card-foot">
              <span>
                <strong>
                  10.8k
                </strong>
                {" vetted"}
              </span>
              <span>
                <strong>
                  Rates by location
                </strong>
              </span>
            </div>
          </a>
          {" "}
        </div>
        {" "}
        <p className="dc-empty" id="dcEmpty" hidden>
          {"No match in the most-hired list. Check the full index below, or "}
          <a href="#callback">
            tell us what you need
          </a>
          .
        </p>
        {" "}
      </div>
      {" "}
    </section>
  );
}
