import { useMemo, useState } from "react";
import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import PlacesClosing from "../components/PlacesClosing";
import type { PlacesContent } from "../types";

function PlacesPage() {
  const { hero, closing } = useLoaderData() as PlacesContent;
  const [region, setRegion] = useState("all");
  const [query, setQuery] = useState("");

  const visiblePlaces = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return hero.items.filter((place) => {
      const matchesRegion = region === "all" || place.region === region;
      const matchesQuery = !normalizedQuery || `${place.neighborhood} ${place.city} ${place.state}`.toLowerCase().includes(normalizedQuery);
      return matchesRegion && matchesQuery;
    });
  }, [hero.items, query, region]);

  return (
    <div className="site-shell places-page">
      <SiteHeader />

      <main id="main-content">
        <section className="places-simple" aria-labelledby="places-title">
          <div className="places-simple__atmosphere" aria-hidden="true">
            <span className="places-simple__orbit" />
            <span className="places-simple__datum" />
            <span className="places-simple__coordinates">37.0902° N / 95.7129° W<small>Neighborhood field guide</small></span>
          </div>

          <div className="places-simple__heading">
            <div>
              <p className="eyebrow">{hero.eyebrow}</p>
              <span>{hero.items.length} featured neighborhoods</span>
            </div>
            <h1 id="places-title">{hero.heading}</h1>
            <p>{hero.description}</p>
          </div>

          <div className="places-simple__controls">
            <label>
              <span>Search a city or neighborhood</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try Brooklyn or Charleston"
              />
            </label>
            <div role="group" aria-label="Filter places by region">
              {hero.regions.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  aria-pressed={region === item.id}
                  onClick={() => setRegion(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {visiblePlaces.length > 0 ? (
            <div className="places-simple__grid" aria-live="polite">
              {visiblePlaces.map((place, index) => (
                <article className="simple-place-card" key={place.id}>
                  <figure>
                    <a href={`/places/${place.id}`} aria-label={`Explore ${place.neighborhood}`}>
                      <img src={place.imageUrl} alt={place.imageAlt} loading={index < 2 ? "eager" : "lazy"} referrerPolicy="no-referrer" />
                    </a>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <a href={place.sourceUrl} target="_blank" rel="noreferrer">{place.credit}</a>
                  </figure>
                  <div>
                    <div className="simple-place-card__title">
                      <div><span>{place.city}, {place.state}</span><h2><a href={`/places/${place.id}`}>{place.neighborhood}</a></h2></div>
                      <span>From {place.entryPrice}</span>
                    </div>
                    <p>{place.character}</p>
                    <div className="simple-place-card__footer">
                      <span>{place.homes} available homes</span>
                      <a href={`/places/${place.id}`}>Explore place <span aria-hidden="true">↗</span></a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="places-simple__empty" role="status">
              <h2>No places match that search yet.</h2>
              <button type="button" onClick={() => { setQuery(""); setRegion("all"); }}>Show all places</button>
            </div>
          )}
        </section>
      </main>
      <PlacesClosing content={closing} />
    </div>
  );
}

export default PlacesPage;
