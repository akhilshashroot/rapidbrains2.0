import { href } from "@/lib/paths";

export default function StaffAugmentationVsManagedStaffingControlSection() {
  return (
    <section className="rb-hg rb-hg-none hod-hero bp-hero">
      {" "}
      <div className="wrap bp-head">
        {" "}
        <nav className="hod-crumbs" aria-label="Breadcrumb">
          <a href={href("/")}>
            Home
          </a>
          <span>
            /
          </span>
          <a href={href("/insights/")}>
            Insights
          </a>
          <span>
            /
          </span>
          <a href={href("/insights/#blogs")}>
            Blogs
          </a>
          <span>
            /
          </span>
          <b>
            Staff augmentation vs managed contract staffing
          </b>
        </nav>
        {" "}
        <a className="bp-cat" href={href("/insights/#blogs")}>
          Engagement models
        </a>
        {" "}
        <h1>
          {"Staff Augmentation vs. Managed Staffing: "}
          <span>
            Control, Overhead and IP
          </span>
        </h1>
        {" "}
        <div className="bp-meta">
          {" "}
          <div className="bp-author">
            <span className="bp-av">
              TA
            </span>
            <div>
              <b>
                Treasa Antony Thoppil
              </b>
              <small>
                Content writer, RapidBrains [confirm role]
              </small>
            </div>
          </div>
          {" "}
          <ul>
            {" "}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="2" />
                <path d="M4 10h16M9 3v4M15 3v4" />
              </svg>
              {"Published "}
              <time dateTime="2026-11-24">
                24 Nov 2026
              </time>
            </li>
            {" "}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12a8 8 0 1 1-2.3-5.6M20 4v5h-5" />
              </svg>
              {"Updated "}
              <time dateTime="2026-11-30">
                30 Nov 2026
              </time>
            </li>
            {" "}
            <li>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4l3 2" />
              </svg>
              <span id="bpRead">
                8 min read
              </span>
            </li>
            {" "}
          </ul>
          {" "}
        </div>
        {" "}
        {" "}
        <figure className="bp-banner">
          {" "}
          <svg viewBox="0 0 1200 500" role="img" aria-labelledby="bnT">
            {" "}
            <title id="bnT">
              Illustration comparing staff augmentation, where your leads direct embedded engineers, with managed contract staffing, where a vendor delivery lead runs the pod
            </title>
            {" "}
            <defs>
              {" "}
              <radialGradient id="g1" cx="0" cy="1" r="0.9">
                <stop offset="0" stopColor="#ffc6d9" stopOpacity=".95" />
                <stop offset="1" stopColor="#ffc6d9" stopOpacity="0" />
              </radialGradient>
              {" "}
              <radialGradient id="g2" cx="1" cy="0" r="0.9">
                <stop offset="0" stopColor="#c9c4ff" stopOpacity=".95" />
                <stop offset="1" stopColor="#c9c4ff" stopOpacity="0" />
              </radialGradient>
              {" "}
              <radialGradient id="g3" cx=".55" cy=".55" r=".5">
                <stop offset="0" stopColor="#dfe9ff" stopOpacity=".9" />
                <stop offset="1" stopColor="#dfe9ff" stopOpacity="0" />
              </radialGradient>
              {" "}
              <linearGradient id="ln" x1="0" x2="1">
                <stop offset="0" stopColor="#ff9ebd" />
                <stop offset="1" stopColor="#9d8bff" />
              </linearGradient>
              {" "}
              <filter id="sh" x="-20%" y="-20%" width="140%" height="160%">
                <feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#1e183c" floodOpacity=".12" />
              </filter>
              {" "}
            </defs>
            {" "}
            <rect width="1200" height="500" fill="#f8f6fc" />
            {" "}
            <rect width="1200" height="500" fill="url(#g1)" />
            <rect width="1200" height="500" fill="url(#g2)" />
            <rect width="1200" height="500" fill="url(#g3)" />
            {" "}
            <g opacity=".35" stroke="#ffffff" strokeWidth="1">
              <path d="M0 125H1200M0 250H1200M0 375H1200M150 0V500M300 0V500M450 0V500M600 0V500M750 0V500M900 0V500M1050 0V500" />
            </g>
            {" "}
            {" "}
            <g filter="url(#sh)">
              <rect x="110" y="88" width="400" height="324" rx="28" fill="#fff" />
            </g>
            {" "}
            <text x="142" y="134" fontFamily="Manrope,Arial" fontSize="13" fontWeight="800" letterSpacing="2" fill="#7d7d81">
              STAFF AUGMENTATION
            </text>
            {" "}
            <text x="142" y="166" fontFamily="Manrope,Arial" fontSize="22" fontWeight="700" fill="#111114">
              Your leads direct the work
            </text>
            {" "}
            <rect x="142" y="196" width="336" height="58" rx="16" fill="#f6f4fa" />
            {" "}
            <circle cx="176" cy="225" r="17" fill="#111114" />
            <text x="176" y="230" textAnchor="middle" fontFamily="Manrope,Arial" fontSize="12" fontWeight="800" fill="#fff">
              TL
            </text>
            {" "}
            <text x="206" y="221" fontFamily="Manrope,Arial" fontSize="13" fontWeight="700" fill="#111114">
              Your tech lead
            </text>
            <text x="206" y="239" fontFamily="Manrope,Arial" fontSize="11.5" fill="#8b8b93">
              Sets priorities · reviews PRs
            </text>
            {" "}
            <path d="M176 254v26" stroke="#d8cfe6" strokeWidth="2" />
            <path d="M176 280H420" stroke="#d8cfe6" strokeWidth="2" />
            {" "}
            <g fontFamily="Manrope,Arial" fontSize="11" fontWeight="800" textAnchor="middle">
              {" "}
              <circle cx="196" cy="318" r="22" fill="#ffe1ec" />
              <text x="196" y="322" fill="#111114">
                YOU
              </text>
              {" "}
              <circle cx="256" cy="318" r="22" fill="#ffe1ec" />
              <text x="256" y="322" fill="#111114">
                YOU
              </text>
              {" "}
              <circle cx="316" cy="318" r="22" fill="#e3e1ff" stroke="url(#ln)" strokeWidth="2.5" />
              <text x="316" y="322" fill="#111114">
                RB
              </text>
              {" "}
              <circle cx="376" cy="318" r="22" fill="#e3e1ff" stroke="url(#ln)" strokeWidth="2.5" />
              <text x="376" y="322" fill="#111114">
                RB
              </text>
              {" "}
            </g>
            {" "}
            <path d="M196 280v16M256 280v16M316 280v16M376 280v16" stroke="#d8cfe6" strokeWidth="2" />
            {" "}
            <rect x="142" y="362" width="160" height="28" rx="14" fill="#f4f3f7" />
            <text x="222" y="380" textAnchor="middle" fontFamily="Manrope,Arial" fontSize="12" fontWeight="700" fill="#3d3d44">
              Control: 100% yours
            </text>
            {" "}
            {" "}
            <g filter="url(#sh)">
              <circle cx="600" cy="250" r="46" fill="#fff" />
            </g>
            {" "}
            <circle cx="600" cy="250" r="46" fill="none" stroke="url(#ln)" strokeWidth="3" />
            {" "}
            <text x="600" y="258" textAnchor="middle" fontFamily="Manrope,Arial" fontSize="24" fontWeight="800" fill="#111114">
              vs
            </text>
            {" "}
            {" "}
            <g filter="url(#sh)">
              <rect x="690" y="88" width="400" height="324" rx="28" fill="#fff" />
            </g>
            {" "}
            <text x="722" y="134" fontFamily="Manrope,Arial" fontSize="13" fontWeight="800" letterSpacing="2" fill="#7d7d81">
              MANAGED CONTRACT STAFFING
            </text>
            {" "}
            <text x="722" y="166" fontFamily="Manrope,Arial" fontSize="22" fontWeight="700" fill="#111114">
              You govern outcomes
            </text>
            {" "}
            <rect x="722" y="196" width="336" height="58" rx="16" fill="#f6f4fa" />
            {" "}
            <circle cx="756" cy="225" r="17" fill="url(#ln)" />
            <text x="756" y="230" textAnchor="middle" fontFamily="Manrope,Arial" fontSize="12" fontWeight="800" fill="#fff">
              DL
            </text>
            {" "}
            <text x="786" y="221" fontFamily="Manrope,Arial" fontSize="13" fontWeight="700" fill="#111114">
              Vendor delivery lead
            </text>
            <text x="786" y="239" fontFamily="Manrope,Arial" fontSize="11.5" fill="#8b8b93">
              Runs standups · owns milestones
            </text>
            {" "}
            <rect x="736" y="276" width="308" height="76" rx="22" fill="none" stroke="#d8cfe6" strokeWidth="2" strokeDasharray="6 6" />
            {" "}
            <g fontFamily="Manrope,Arial" fontSize="11" fontWeight="800" textAnchor="middle">
              {" "}
              <circle cx="790" cy="314" r="22" fill="#e3e1ff" />
              <text x="790" y="318" fill="#111114">
                DEV
              </text>
              {" "}
              <circle cx="852" cy="314" r="22" fill="#e3e1ff" />
              <text x="852" y="318" fill="#111114">
                DEV
              </text>
              {" "}
              <circle cx="914" cy="314" r="22" fill="#e3e1ff" />
              <text x="914" y="318" fill="#111114">
                QA
              </text>
              {" "}
              <circle cx="976" cy="314" r="22" fill="#e3e1ff" />
              <text x="976" y="318" fill="#111114">
                OPS
              </text>
              {" "}
            </g>
            {" "}
            <path d="M756 254v22" stroke="#d8cfe6" strokeWidth="2" />
            {" "}
            <rect x="722" y="362" width="190" height="28" rx="14" fill="#f4f3f7" />
            <text x="817" y="380" textAnchor="middle" fontFamily="Manrope,Arial" fontSize="12" fontWeight="700" fill="#3d3d44">
              Overhead: absorbed
            </text>
            {" "}
            {" "}
            <g fontFamily="Manrope,Arial" fontSize="13" fontWeight="700" textAnchor="middle">
              {" "}
              <rect x="440" y="440" width="96" height="32" rx="16" fill="#fff" />
              <text x="488" y="461" fill="#111114">
                Control
              </text>
              {" "}
              <rect x="548" y="440" width="104" height="32" rx="16" fill="#fff" />
              <text x="600" y="461" fill="#111114">
                Overhead
              </text>
              {" "}
              <rect x="664" y="440" width="104" height="32" rx="16" fill="#fff" />
              <text x="716" y="461" fill="#111114">
                IP title
              </text>
              {" "}
            </g>
            {" "}
          </svg>
          {" "}
        </figure>
        {" "}
      </div>
      {" "}
    </section>
  );
}
