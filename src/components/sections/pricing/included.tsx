import type { PricingPage } from "@/lib/pricing";
import SectionHeading from "./section-heading";

export default function IncludedSection({ page: { included } }: { page: PricingPage }) {
  return (
    <section className="rbh-sec rbh-sec--soft" id="included">
      <div className="rbh-wrap">
        <SectionHeading {...included} />
        <div className="pr-inc rbh-rv">
          {included.items.map(({ icon, title, text }, i) => (
            <div key={i}>
              <i>{icon}</i>
              <b>{title}</b>
              {text && <small>{text}</small>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
