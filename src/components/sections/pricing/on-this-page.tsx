export default function OnThisPageSection() {
  return (
    <nav className="rbh-subnav" aria-label="On this page">
      <div className="rbh-subnav-in">
        <a href="#plans">
          Plans
        </a>
        <a href="#comparison">
          Compare services
        </a>
        <a href="#estimate">
          Estimate your cost
        </a>
        <a href="#included">
          {"What's included"}
        </a>
        <a href="#market">
          vs the market
        </a>
        <a href="#faq">
          FAQ
        </a>
        <div className="pr-cur-sn" role="group" aria-label="Currency">
          <span>
            Prices in
          </span>
          <button type="button" data-c="EUR" aria-label="Euro">
            EUR
            <i>
              {" €"}
            </i>
          </button>
          <button type="button" data-c="USD" aria-label="US dollar">
            USD
            <i>
              {" $"}
            </i>
          </button>
          <button type="button" data-c="GBP" aria-label="British pound">
            GBP
            <i>
              {" £"}
            </i>
          </button>
        </div>
      </div>
    </nav>
  );
}
