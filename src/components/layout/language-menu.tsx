import "@/styles/site/language-currency.css";

const LANGUAGES = [
  { code: "en", name: "English" },
  { code: "de", name: "Deutsch" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "nl", name: "Nederlands" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
];

const CURRENCIES = [
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "USD", symbol: "$", name: "US dollar" },
  { code: "GBP", symbol: "£", name: "British pound" },
];

/** Language and currency menu in the header. `/js/currency.js` makes it work. Only English exists so far. */
export default function LanguageMenu() {
  return (
    <div className="rb-lang" id="rbLang">
      <button
        type="button"
        className="rb-lang-btn"
        aria-haspopup="true"
        aria-expanded="false"
        aria-label="Select language and currency"
      >
        <svg
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9" />
        </svg>
        <span>EN</span>
      </button>
      <div className="rb-lang-menu" role="menu" aria-label="Language">
        <p className="rb-lang-h">Language</p>
        {LANGUAGES.map(({ code, name }) => (
          <a
            key={code}
            role="menuitemradio"
            href="#"
            data-lang={code}
            aria-checked={code === "en"}
            className={code === "en" ? "on" : undefined}
          >
            <span>{name}</span>
            {code === "en" ? <i aria-hidden="true">✓</i> : <small>Coming soon</small>}
          </a>
        ))}
        <p className="rb-lang-note" role="status">
          This language version is coming soon.
        </p>
        <p className="rb-lang-h rb-lang-h2">Currency</p>
        <div className="rb-lang-cur" role="group" aria-label="Currency">
          {CURRENCIES.map(({ code, symbol, name }) => (
            <button key={code} type="button" data-c={code} aria-label={name}>
              {code}
              <i>{` ${symbol}`}</i>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
