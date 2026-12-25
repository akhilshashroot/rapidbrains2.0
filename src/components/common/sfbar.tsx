export default function SfbarSection() {
  return (
    <div className="sf-bar" id="sfBar" role="region" aria-label="Your team">
      {" "}
      <div className="sf-bar-av" id="sfBarAv" />
      {" "}
      <div className="sf-bar-t">
        <b id="sfBarN" />
        <small id="sfBarSave" />
      </div>
      {" "}
      <strong id="sfBarCost" />
      {" "}
      <button className="btn" type="button" id="sfBarBtn">
        Review team
      </button>
      {" "}
    </div>
  );
}
