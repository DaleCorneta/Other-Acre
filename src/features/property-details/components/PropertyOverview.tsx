import type { PropertyDetailsContent } from "../types";

type PropertyOverviewProps = {
  content: PropertyDetailsContent["property"]["overview"];
  title: string;
};

function PropertyOverview({ content, title }: PropertyOverviewProps) {
  return (
    <section className="property-overview" aria-labelledby="property-overview-title">
      <div className="property-overview__atmosphere" aria-hidden="true">
        <span className="property-overview__arc" />
        <span className="property-overview__notation">OA—D / 02<small>{title}</small></span>
      </div>

      <header className="property-overview__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Overview / 02</span>
        </div>
        <h2 id="property-overview-title">{content.heading}</h2>
        <p>{content.description}</p>
      </header>

      <div className="property-overview__body">
        <blockquote>“{content.quote}”</blockquote>

        <div className="property-overview__record">
          <p>Property record</p>
          <dl>
            {content.record.map((item) => <div key={item.label}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
          </dl>
        </div>

        <div className="property-overview__highlights">
          <p>What stands out</p>
          {content.highlights.map((highlight, index) => (
            <article key={highlight.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><h3>{highlight.title}</h3><p>{highlight.description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PropertyOverview;
