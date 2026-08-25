import { useEffect, useState } from "react";

import type { HomeContent } from "../types";

type PlacesContent = HomeContent["places"];

interface PlaceDecoderProps {
  content: PlacesContent;
}

function PlaceDecoder({ content }: PlaceDecoderProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const activeIndex = content.items.findIndex((place) => place.id === activeId);
  const activePlace = content.items[activeIndex];

  useEffect(() => {
    content.items.forEach(({ imageUrl }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = imageUrl;
    });
  }, [content.items]);

  return (
    <section className="place-decoder" aria-labelledby="place-decoder-title">
      <header className="place-decoder__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="place-decoder-title">{content.heading}</h2>
        </div>
        <p>{content.description}</p>
      </header>

      <div className="place-decoder__workspace">
        <nav className="place-index" aria-label="Choose a neighborhood">
          <span className="place-index__label">Places in this edition</span>
          {content.items.map((place, index) => {
            const isActive = activeId === place.id;

            return (
              <button
                type="button"
                key={place.id}
                data-active={isActive}
                aria-pressed={isActive}
                onClick={() => setActiveId(place.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>
                  <strong>{place.neighborhood}</strong>
                  <small>{place.city}, {place.state}</small>
                </span>
                <span aria-hidden="true">{isActive ? "—" : "+"}</span>
              </button>
            );
          })}
          <a href="/places">Browse all places <span aria-hidden="true">↗</span></a>
        </nav>

        <div className="place-portrait">
          <img
            key={activePlace.id}
            src={activePlace.imageUrl}
            alt={activePlace.imageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <span className="place-portrait__edition" aria-hidden="true">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <div className="place-portrait__caption">
            <span>Now reading</span>
            <strong>{activePlace.neighborhood}</strong>
            <small>{activePlace.city} / {activePlace.state}</small>
          </div>
          <a
            className="place-portrait__credit"
            href={activePlace.sourceUrl}
            target="_blank"
            rel="noreferrer"
          >
            {activePlace.credit}
          </a>
        </div>

        <aside className="place-pulse" aria-live="polite">
          <div className="place-pulse__intro">
            <span>Local pulse / editorial signal</span>
            <p>{activePlace.character}</p>
          </div>

          <div className="place-pulse__signals">
            {activePlace.signals.map((signal) => (
              <div key={signal.label}>
                <span>{signal.label}</span>
                <span className="place-pulse__track" aria-hidden="true">
                  <span style={{ transform: `scaleX(${signal.value / 100})` }} />
                </span>
                <strong>{signal.value}</strong>
              </div>
            ))}
          </div>

          <div className="place-pulse__day">
            <span>A day, approximately</span>
            {activePlace.day.map((moment) => (
              <div key={moment.time}>
                <time>{moment.time}</time>
                <p>{moment.detail}</p>
              </div>
            ))}
          </div>

          <div className="place-pulse__footer">
            <div><span>Entry point</span><strong>{activePlace.entryPrice}</strong></div>
            <a href={`/places/${activePlace.id}`}>{activePlace.homes} homes <span aria-hidden="true">↗</span></a>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default PlaceDecoder;
