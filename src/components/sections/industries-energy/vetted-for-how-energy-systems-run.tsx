export default function VettedForHowEnergySystemsRunSection() {
  return (
    <section className="content-section ts-caps">
      {" "}
      <div className="wrap">
        {" "}
        <div className="hod-section-head">
          <div>
            <h2>
              {"Vetted for how "}
              <span className="muted-word">
                energy systems run.
              </span>
            </h2>
          </div>
          <p>
            Beyond the language test: engineers are screened on the problems energy teams actually face.
          </p>
        </div>
        {" "}
        <div className="ts-cap-grid">
          {" "}
          <div className="ts-cap">
            <i>
              GR
            </i>
            <div>
              <b>
                Grid software
              </b>
              <p>
                DERMS, ADMS and substation applications.
              </p>
              <small>
                IEC 61850 · DNP3 · CIM (IEC 61968/70)
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              MT
            </i>
            <div>
              <b>
                {"Metering & billing"}
              </b>
              <p>
                AMI head-ends, meter data management and billing.
              </p>
              <small>
                AMI · MDM · DLMS/COSEM
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              FC
            </i>
            <div>
              <b>
                Forecasting
              </b>
              <p>
                Load, price and renewable generation forecasts.
              </p>
              <small>
                Time series · weather data · ML
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              DE
            </i>
            <div>
              <b>
                {"DER & EV"}
              </b>
              <p>
                Connecting solar, batteries and chargers to the grid.
              </p>
              <small>
                IEEE 2030.5 · OCPP · OpenADR
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              OT
            </i>
            <div>
              <b>
                OT security
              </b>
              <p>
                Security controls for control systems and substations.
              </p>
              <small>
                IEC 62351 · IEC 62443 · NERC CIP
              </small>
            </div>
          </div>
          {" "}
          <div className="ts-cap">
            <i>
              DP
            </i>
            <div>
              <b>
                Energy data platforms
              </b>
              <p>
                Time-series data at scale for operations and reporting.
              </p>
              <small>
                Kafka · TimescaleDB · Spark
              </small>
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
