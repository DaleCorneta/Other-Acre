import { useLayoutEffect, useRef, useState } from "react";

import type { HomeContent } from "../types";

type FeelingContent = HomeContent["feelings"];

interface FindByFeelingProps {
  content: FeelingContent;
}

function FindByFeeling({ content }: FindByFeelingProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const cardRefs = useRef(new Map<string, HTMLElement>());
  const previousRects = useRef(new Map<string, DOMRect>());

  function selectFeeling(id: string) {
    if (id === activeId) return;

    previousRects.current = new Map(
      Array.from(cardRefs.current, ([cardId, element]) => [
        cardId,
        element.getBoundingClientRect(),
      ]),
    );
    setActiveId(id);
  }

  useLayoutEffect(() => {
    if (
      previousRects.current.size === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      previousRects.current.clear();
      return;
    }

    cardRefs.current.forEach((element, id) => {
      const previous = previousRects.current.get(id);
      if (!previous) return;

      const next = element.getBoundingClientRect();
      const deltaX = previous.left - next.left;
      const deltaY = previous.top - next.top;
      const scaleX = previous.width / next.width;
      const scaleY = previous.height / next.height;

      element.getAnimations().forEach((animation) => animation.cancel());
      element.animate(
        [
          {
            transform: `translate(${deltaX}px, ${deltaY}px) scale(${scaleX}, ${scaleY})`,
            transformOrigin: "top left",
          },
          { transform: "none", transformOrigin: "top left" },
        ],
        {
          duration: 620,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    });

    previousRects.current.clear();
  }, [activeId]);

  return (
    <section className="feelings" aria-labelledby="feelings-title">
      <div className="feelings__atmosphere" aria-hidden="true">
        <span className="feelings__survey-grid" />
        <span className="feelings__contours" />
        <span className="feelings__datum feelings__datum--one" />
        <span className="feelings__datum feelings__datum--two" />
        <span className="feelings__coordinates">
          37.0902° N / 95.7129° W
          <small>American field notes · 024</small>
        </span>
      </div>

      <div className="feelings__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="feelings-title">{content.heading}</h2>
        </div>
        <div className="feelings__intro">
          <p>{content.description}</p>
          <a href="/collections">
            Explore every perspective <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

      <div className="feelings__rail">
        {content.items.map((item, index) => {
          const isActive = activeId === item.id;

          return (
            <article
              key={item.id}
              className="feeling-card"
              data-active={isActive}
              ref={(element) => {
                if (element) cardRefs.current.set(item.id, element);
                else cardRefs.current.delete(item.id);
              }}
            >
              <button
                type="button"
                aria-expanded={isActive}
                aria-label={`Explore ${item.title}`}
                onClick={() => selectFeeling(item.id)}
              >
                <img
                  src={item.imageUrl}
                  alt=""
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <span className="feeling-card__shade" aria-hidden="true" />
                <span className="feeling-card__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="feeling-card__content">
                  <span className="feeling-card__title">{item.title}</span>
                  <span className="feeling-card__details">
                    <span>{item.summary}</span>
                    <span>{item.count} homes</span>
                  </span>
                </span>
                <span className="feeling-card__action" aria-hidden="true">
                  {isActive ? "Explore collection ↗" : "+"}
                </span>
              </button>
              <a
                className="feeling-card__credit"
                href={item.sourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                {item.credit}
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default FindByFeeling;
