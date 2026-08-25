import { useState } from "react";

import type { HomeContent } from "../types";

type ListingsContent = HomeContent["listings"];

interface SelectedResidencesProps {
  content: ListingsContent;
}

function SelectedResidences({ content }: SelectedResidencesProps) {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  function toggleSaved(id: string) {
    setSavedIds((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id],
    );
  }

  return (
    <section className="residences" aria-labelledby="residences-title">
      <div className="residences__topline" aria-hidden="true">
        <span>OA / Property atlas</span>
        <span>United States · Edition 01</span>
      </div>

      <header className="residences__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="residences-title">{content.heading}</h2>
        </div>
        <div className="residences__heading-aside">
          <p>{content.description}</p>
          <div>
            <span>{String(content.total).padStart(3, "0")}</span>
            <small>homes in the complete atlas</small>
          </div>
        </div>
      </header>

      <div className="residences__atlas">
        {content.items.map((listing, index) => {
          const isSaved = savedIds.includes(listing.id);

          return (
            <article
              className="residence-card"
              data-featured={index === 0}
              key={listing.id}
            >
              <div className="residence-card__image">
                <img
                  src={listing.imageUrl}
                  alt={listing.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <span className="residence-card__status">{listing.status}</span>
                <span className="residence-card__number" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  className="residence-card__save"
                  data-saved={isSaved}
                  aria-pressed={isSaved}
                  aria-label={`${isSaved ? "Remove" : "Save"} ${listing.title}`}
                  onClick={() => toggleSaved(listing.id)}
                >
                  <span aria-hidden="true">{isSaved ? "♥" : "♡"}</span>
                </button>
                <a
                  className="residence-card__credit"
                  href={listing.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {listing.credit}
                </a>
              </div>

              <div className="residence-card__body">
                <div className="residence-card__identity">
                  <span>{listing.neighborhood}</span>
                  <h3>{listing.title}</h3>
                  <p>{listing.location}</p>
                </div>
                <dl className="residence-card__facts">
                  <div><dt>Beds</dt><dd>{listing.beds}</dd></div>
                  <div><dt>Baths</dt><dd>{listing.baths}</dd></div>
                  <div><dt>Interior</dt><dd>{listing.squareFeet} ft²</dd></div>
                </dl>
                <div className="residence-card__footer">
                  <strong>{listing.price}</strong>
                  <a href={`/listings/${listing.id}`}>View home <span aria-hidden="true">↗</span></a>
                </div>
              </div>

              <span className="residence-card__coordinates" aria-hidden="true">
                {listing.coordinates}
              </span>
            </article>
          );
        })}
      </div>

      <footer className="residences__footer">
        <p><span>Updated weekly</span> · Every home reviewed by our editorial team</p>
        <a href="/residences">Enter the complete atlas <span aria-hidden="true">↗</span></a>
      </footer>
    </section>
  );
}

export default SelectedResidences;
