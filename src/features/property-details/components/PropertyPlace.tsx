import type { PropertyDetailsContent } from "../types";

type PropertyPlaceProps = {
  content: PropertyDetailsContent["property"]["place"];
  coordinates: string;
  propertyId: string;
};

function PropertyPlace({ content, coordinates, propertyId }: PropertyPlaceProps) {
  return (
    <section className="property-place" aria-labelledby="property-place-title">
      <header className="property-place__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Place study / 03</span>
        </div>
        <h2 id="property-place-title">{content.heading}</h2>
        <p>{content.description}</p>
      </header>

      <div className="property-place__body">
        <div className="property-place__map" role="img" aria-label={`Concept map centered on ${content.mapLabel}`}>
          <div className="property-place__streets" aria-hidden="true">
            <span /><span /><span /><span />
          </div>
          <span className="property-place__home-marker">OA<small>Residence</small></span>
          {content.nearby.map((place, index) => (
            <span className={`property-place__pin property-place__pin--${index + 1}`} key={place.name}>{index + 1}<small>{place.name}</small></span>
          ))}
          <div className="property-place__map-footer">
            <span>{content.mapLabel}</span>
            <span>{coordinates}</span>
            <a href={`/listings/${propertyId}/map`}>Open full map ↗</a>
          </div>
        </div>

        <div className="property-place__context">
          <div className="property-place__rhythm">
            <p>A day, approximately</p>
            {content.rhythm.map((item) => <div key={item.time}><time>{item.time}</time><span>{item.detail}</span></div>)}
          </div>
          <div className="property-place__nearby">
            <p>Nearby</p>
            {content.nearby.map((place, index) => <div key={place.name}><span>{String(index + 1).padStart(2, "0")}</span><strong>{place.name}</strong><small>{place.travel}</small></div>)}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertyPlace;
