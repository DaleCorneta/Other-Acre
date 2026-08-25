import { useMemo, useState } from "react";

import type { ListingsContent } from "../types";

type ResidenceResultsProps = {
  content: ListingsContent["results"];
  view: "edit" | "map";
  onViewChange: (view: "edit" | "map") => void;
};

type Residence = ListingsContent["results"]["items"][number];

function PropertyCard({ residence, isSaved, onSave }: { residence: Residence; isSaved: boolean; onSave: () => void }) {
  return (
    <article className="simple-property-card">
      <figure>
        <a href={`/listings/${residence.id}`} aria-label={`View ${residence.title}`}>
          <img src={residence.imageUrl} alt={residence.imageAlt} loading="lazy" referrerPolicy="no-referrer" />
        </a>
        <span>{residence.status}</span>
        <button
          type="button"
          aria-label={isSaved ? `Remove ${residence.title} from saved homes` : `Save ${residence.title}`}
          aria-pressed={isSaved}
          onClick={onSave}
        >
          <span aria-hidden="true">{isSaved ? "♥" : "♡"}</span>
        </button>
      </figure>
      <div>
        <div className="simple-property-card__heading">
          <div>
            <h3><a href={`/listings/${residence.id}`}>{residence.title}</a></h3>
            <p>{residence.neighborhood} · {residence.city}, {residence.state}</p>
          </div>
          <strong>{residence.price}</strong>
        </div>
        <dl>
          <div><dt>Beds</dt><dd>{residence.beds}</dd></div>
          <div><dt>Baths</dt><dd>{residence.baths}</dd></div>
          <div><dt>Interior</dt><dd>{residence.squareFeet} sq ft</dd></div>
        </dl>
      </div>
    </article>
  );
}

function ResidenceResults({ content, view, onViewChange }: ResidenceResultsProps) {
  const [activeCollection, setActiveCollection] = useState("all");
  const [sortOrder, setSortOrder] = useState("editorial");
  const [savedIds, setSavedIds] = useState<Set<string>>(() => new Set());
  const [selectedMapId, setSelectedMapId] = useState(content.items[0].id);

  const visibleItems = useMemo(() => {
    const items = activeCollection === "all"
      ? [...content.items]
      : content.items.filter((item) => item.collection.includes(activeCollection));

    if (sortOrder === "price-low") items.sort((a, b) => a.priceValue - b.priceValue);
    if (sortOrder === "price-high") items.sort((a, b) => b.priceValue - a.priceValue);
    if (sortOrder === "name") items.sort((a, b) => a.title.localeCompare(b.title));
    return items;
  }, [activeCollection, content.items, sortOrder]);

  const selectedHome = content.items.find((item) => item.id === selectedMapId) ?? content.items[0];

  function toggleSaved(id: string) {
    setSavedIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section className="simple-results" aria-labelledby="results-title">
      <div className="simple-results__header">
        <div>
          <p className="eyebrow">Available residences</p>
          <h2 id="results-title">Homes to consider</h2>
          <p>{visibleItems.length} shown · {content.visibleLabel.replace(/^Showing 6 of /, "")} total</p>
        </div>

        <div className="simple-results__view" aria-label="Choose results view">
          <button type="button" aria-pressed={view === "edit"} onClick={() => onViewChange("edit")}>Grid</button>
          <button type="button" aria-pressed={view === "map"} onClick={() => onViewChange("map")}>Map</button>
        </div>
      </div>

      <div className="simple-results__toolbar">
        <div role="group" aria-label="Filter homes">
          {content.collections.map((collection) => (
            <button
              type="button"
              key={collection.id}
              aria-pressed={activeCollection === collection.id}
              onClick={() => setActiveCollection(collection.id)}
            >
              {collection.label} <span>{collection.count}</span>
            </button>
          ))}
        </div>
        <label>
          <span>Sort</span>
          <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
            {content.sortOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
          </select>
        </label>
      </div>

      {view === "edit" ? (
        <div className="simple-results__grid" aria-live="polite">
          {visibleItems.map((residence) => (
            <PropertyCard
              key={residence.id}
              residence={residence}
              isSaved={savedIds.has(residence.id)}
              onSave={() => toggleSaved(residence.id)}
            />
          ))}
        </div>
      ) : (
        <div className="simple-map" aria-live="polite">
          <div className="simple-map__field">
            {content.items.map((residence, index) => (
              <button
                type="button"
                key={residence.id}
                style={{ left: `${residence.mapPosition.x}%`, top: `${residence.mapPosition.y}%` }}
                aria-label={`Show ${residence.title} in ${residence.city}`}
                aria-pressed={selectedMapId === residence.id}
                onClick={() => setSelectedMapId(residence.id)}
              >
                {index + 1}
              </button>
            ))}
            <span>United States · Approximate locations</span>
          </div>
          <PropertyCard
            residence={selectedHome}
            isSaved={savedIds.has(selectedHome.id)}
            onSave={() => toggleSaved(selectedHome.id)}
          />
        </div>
      )}

      <a className="simple-results__more" href="/listings?offset=6">Load more homes</a>
    </section>
  );
}

export default ResidenceResults;
