import { useState } from "react";
import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import PropertyClosing from "../components/PropertyClosing";
import PropertyFinancing from "../components/PropertyFinancing";
import PropertyOverview from "../components/PropertyOverview";
import PropertyPlace from "../components/PropertyPlace";
import type { PropertyDetailsContent } from "../types";

function PropertyDetailsPage() {
  const { property, closing } = useLoaderData() as PropertyDetailsContent;
  const [isSaved, setIsSaved] = useState(false);
  const [shareLabel, setShareLabel] = useState("Share ↗");

  async function shareProperty() {
    const shareData = { title: property.title, text: `${property.title} · ${property.location}`, url: window.location.href };
    if (navigator.share) {
      await navigator.share(shareData).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(window.location.href);
    setShareLabel("Link copied ✓");
  }

  return (
    <div className="site-shell property-detail-page">
      <SiteHeader />

      <main id="main-content">
        <section className="property-detail-opening" aria-labelledby="property-title">
          <div className="property-detail-opening__atmosphere" aria-hidden="true">
            <span className="property-detail-opening__orbit" />
            <span className="property-detail-opening__coordinate">{property.coordinates}<small>Residence / {property.id}</small></span>
          </div>

          <div className="property-detail-opening__breadcrumb">
            <a href="/listings">All residences</a><span aria-hidden="true">/</span><span>{property.location}</span>
          </div>

          <header className="property-detail-opening__header">
            <div>
              <p className="eyebrow">{property.eyebrow}</p>
              <span>{property.status}</span>
            </div>
            <div>
              <p>{property.neighborhood} · {property.location}</p>
              <h1 id="property-title">{property.title}</h1>
            </div>
            <div className="property-detail-opening__price">
              <span>Asking price</span>
              <strong>{property.price}</strong>
              <div>
                <button type="button" aria-pressed={isSaved} onClick={() => setIsSaved((value) => !value)}>{isSaved ? "Saved ♥" : "Save ♡"}</button>
                <button type="button" onClick={shareProperty}>{shareLabel}</button>
              </div>
            </div>
          </header>

          <div className="property-gallery">
            {property.gallery.map((image, index) => (
              <figure key={image.imageUrl}>
                <img src={image.imageUrl} alt={image.imageAlt} loading={index === 0 ? "eager" : "lazy"} referrerPolicy="no-referrer" />
                {index === 0 && <span>Exterior / Main view</span>}
                <a href={image.sourceUrl} target="_blank" rel="noreferrer">{image.credit}</a>
              </figure>
            ))}
            <a href={`/listings/${property.id}/gallery`}>View all {property.gallery.length} photographs <span aria-hidden="true">↗</span></a>
          </div>

          <div className="property-detail-opening__summary">
            <p>{property.pointOfView}</p>
            <dl>
              {property.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
            <div>
              <a href={property.viewingAction.href}>{property.viewingAction.label} <span aria-hidden="true">↗</span></a>
              <small>{property.viewingAction.note}</small>
            </div>
          </div>
        </section>
        <PropertyOverview content={property.overview} title={property.title} />
        <PropertyPlace content={property.place} coordinates={property.coordinates} propertyId={property.id} />
        <PropertyFinancing content={property.financing} askingPrice={property.price} propertyId={property.id} />
      </main>
      <PropertyClosing content={closing} propertyId={property.id} />
    </div>
  );
}

export default PropertyDetailsPage;
