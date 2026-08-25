import type { PropertyDetailsContent } from "../types";

type PropertyFinancingProps = {
  content: PropertyDetailsContent["property"]["financing"];
  askingPrice: string;
  propertyId: string;
};

function PropertyFinancing({ content, askingPrice, propertyId }: PropertyFinancingProps) {
  return (
    <section className="property-financing" aria-labelledby="property-financing-title">
      <div className="property-financing__atmosphere" aria-hidden="true">
        <span className="property-financing__rings" />
        <span className="property-financing__notation">Estimate / 04<small>For orientation only</small></span>
      </div>

      <header className="property-financing__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Asking price · {askingPrice}</span>
        </div>
        <h2 id="property-financing-title">{content.heading}</h2>
        <p>{content.description}</p>
      </header>

      <div className="property-financing__body">
        <div className="property-financing__total">
          <p>Illustrative monthly ownership</p>
          <strong>{content.estimatedMonthly}</strong>
          <span>per month</span>
          <div className="property-financing__bar" aria-label="Estimated monthly cost composition">
            {content.monthlyBreakdown.filter((item) => item.share > 0).map((item) => <i key={item.label} style={{ width: `${item.share}%` }} title={`${item.label}: ${item.value}`} />)}
          </div>
        </div>

        <div className="property-financing__ledger">
          <p>Monthly breakdown</p>
          {content.monthlyBreakdown.map((item, index) => (
            <div key={item.label}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.label}</strong><span>{item.value}</span></div>
          ))}
        </div>

        <div className="property-financing__assumptions">
          <p>Assumptions</p>
          <dl>{content.assumptions.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
          <a href={`/listings/${propertyId}/estimate`}>Adjust estimate <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <p className="property-financing__disclaimer">{content.disclaimer}</p>
    </section>
  );
}

export default PropertyFinancing;
