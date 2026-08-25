import { useState } from "react";
import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import SavedClosing from "../components/SavedClosing";
import type { SavedContent } from "../types";

function SavedPage() {
  const { hero, closing } = useLoaderData() as SavedContent;
  const [savedIds, setSavedIds] = useState(() => new Set(hero.items.map((item) => item.id)));
  const visibleItems = hero.items.filter((item) => savedIds.has(item.id));

  function removeSaved(id: string) {
    setSavedIds((current) => {
      const next = new Set(current);
      next.delete(id);
      return next;
    });
  }

  return (
    <div className="site-shell saved-page">
      <SiteHeader />

      <main id="main-content">
        <section className="saved-opening" aria-labelledby="saved-page-title">
          <div className="saved-opening__atmosphere" aria-hidden="true">
            <span className="saved-opening__orbit" />
            <span className="saved-opening__notation">OA—S / 01<small>A considered shortlist</small></span>
          </div>

          <header className="saved-opening__heading">
            <div>
              <p className="eyebrow">{hero.eyebrow}</p>
              <span>{visibleItems.length} {visibleItems.length === 1 ? "residence" : "residences"}</span>
            </div>
            <h1 id="saved-page-title">{hero.heading}</h1>
            <p>{hero.description}</p>
          </header>

          {visibleItems.length > 0 ? (
            <div className="saved-opening__grid" aria-live="polite">
              {visibleItems.map((property, index) => (
                <article className="saved-property-card" key={property.id}>
                  <figure>
                    <a href={`/listings/${property.id}`} aria-label={`View ${property.title}`}>
                      <img src={property.imageUrl} alt={property.imageAlt} loading={index < 2 ? "eager" : "lazy"} referrerPolicy="no-referrer" />
                    </a>
                    <span>{property.status}</span>
                    <button type="button" onClick={() => removeSaved(property.id)} aria-label={`Remove ${property.title} from saved homes`}>Remove ×</button>
                    <a href={property.sourceUrl} target="_blank" rel="noreferrer">{property.credit}</a>
                  </figure>
                  <div className="saved-property-card__body">
                    <div className="saved-property-card__meta"><span>{property.savedLabel}</span><strong>{property.price}</strong></div>
                    <h2><a href={`/listings/${property.id}`}>{property.title}</a></h2>
                    <p>{property.neighborhood} · {property.location}</p>
                    <blockquote>“{property.note}”</blockquote>
                    <footer>
                      <dl>
                        <div><dt>Beds</dt><dd>{property.beds}</dd></div>
                        <div><dt>Baths</dt><dd>{property.baths}</dd></div>
                        <div><dt>Interior</dt><dd>{property.squareFeet} sq ft</dd></div>
                      </dl>
                      <a href={`/listings/${property.id}`}>Open residence <span aria-hidden="true">↗</span></a>
                    </footer>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="saved-opening__empty" role="status">
              <span aria-hidden="true">♡</span>
              <h2>Your shortlist is clear for now.</h2>
              <p>Return to the residences and save any home worth a second look.</p>
              <a href="/listings">Browse residences <span aria-hidden="true">→</span></a>
            </div>
          )}
        </section>
      </main>
      <SavedClosing content={closing} savedCount={visibleItems.length} />
    </div>
  );
}

export default SavedPage;
