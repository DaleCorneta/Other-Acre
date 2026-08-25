import { useState } from "react";
import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import ListingsClosing from "../components/ListingsClosing";
import ResidenceResults from "../components/ResidenceResults";
import type { ListingsContent } from "../types";

function ListingsPage() {
  const { hero, results, closing } = useLoaderData() as ListingsContent;
  const [selectedFeeling, setSelectedFeeling] = useState(hero.feelings[0]);
  const [activeView, setActiveView] = useState<"edit" | "map">("edit");

  return (
    <div className="site-shell listings-page listings-page--simplified">
      <SiteHeader />

      <main id="main-content">
        <section className="listings-simple-hero" aria-labelledby="listings-title">
          <div className="listings-simple-hero__atmosphere" aria-hidden="true">
            <span className="listings-simple-hero__survey" />
            <span className="listings-simple-hero__orbit" />
            <span className="listings-simple-hero__datum" />
            <span className="listings-simple-hero__coordinates">
              37.0902° N / 95.7129° W
              <small>National residence field · 142</small>
            </span>
          </div>

          <div className="listings-simple-hero__copy">
            <p className="eyebrow">Residences across America</p>
            <h1 id="listings-title">Find a home that fits real life.</h1>
            <p>{hero.description}</p>
          </div>

          <figure className="listings-simple-hero__image">
            <img
              src={hero.featured.imageUrl}
              alt={hero.featured.imageAlt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <figcaption>
              <span>Featured</span>
              <strong>{hero.featured.title}</strong>
              <span>{hero.featured.location} · {hero.featured.price}</span>
            </figcaption>
            <a href={hero.featured.sourceUrl} target="_blank" rel="noreferrer">{hero.featured.credit}</a>
          </figure>

          <form className="listings-simple-search" action="/listings" method="get">
            <fieldset>
              <legend className="sr-only">I am looking to</legend>
              {hero.intents.map((intent, index) => (
                <label key={intent.id}>
                  <input type="radio" name="intent" value={intent.id} defaultChecked={index === 0} />
                  <span>{intent.label}</span>
                </label>
              ))}
            </fieldset>

            <label className="listings-simple-search__location">
              <span>Location</span>
              <input type="search" name="location" placeholder={hero.locationPlaceholder} autoComplete="off" />
            </label>

            <label className="listings-simple-search__budget">
              <span>Budget</span>
              <select name="budget" defaultValue={hero.budgets[0]}>
                {hero.budgets.map((budget) => <option key={budget}>{budget}</option>)}
              </select>
            </label>

            <button type="submit">Search homes <span aria-hidden="true">→</span></button>

            <div className="listings-simple-search__feelings" role="group" aria-label="Lifestyle preference">
              <span>Optional:</span>
              {hero.feelings.map((feeling) => (
                <button
                  type="button"
                  key={feeling}
                  aria-pressed={selectedFeeling === feeling}
                  onClick={() => setSelectedFeeling(feeling)}
                >
                  {feeling}
                </button>
              ))}
              <input type="hidden" name="feeling" value={selectedFeeling} />
            </div>
          </form>

          <div className="listings-simple-hero__summary">
            <span><strong>{hero.totalHomes}</strong> curated homes</span>
            <span><strong>{hero.totalPlaces}</strong> places across the US</span>
            <span>{hero.updatedLabel}</span>
          </div>
        </section>

        <ResidenceResults content={results} view={activeView} onViewChange={setActiveView} />
      </main>

      <ListingsClosing content={closing} />
    </div>
  );
}

export default ListingsPage;
