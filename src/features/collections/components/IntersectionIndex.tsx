import { useState } from "react";

import type { CollectionsContent } from "../types";

type IntersectionIndexProps = {
  content: CollectionsContent["intersections"];
};

function IntersectionIndex({ content }: IntersectionIndexProps) {
  const [paceId, setPaceId] = useState(content.paces[0].id);
  const [priorityId, setPriorityId] = useState(content.priorities[1].id);
  const pace = content.paces.find((item) => item.id === paceId) ?? content.paces[0];
  const priority = content.priorities.find((item) => item.id === priorityId) ?? content.priorities[0];
  const match = content.matches.find((item) => item.paceId === paceId && item.priorityId === priorityId) ?? content.matches[0];

  return (
    <section className="intersection-index" aria-labelledby="intersection-title">
      <div className="intersection-index__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Two signals · One uncommon edit</span>
        </div>
        <h2 id="intersection-title">{content.heading}</h2>
        <p>{content.description}</p>
      </div>

      <div className="intersection-index__instrument">
        <fieldset className="intersection-axis intersection-axis--pace">
          <legend><span>Axis A</span> Choose a pace</legend>
          <div>
            {content.paces.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={paceId === item.id}
                onClick={() => setPaceId(item.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.label}</strong>
                <small>{item.note}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="intersection-index__equation" aria-live="polite">
          <span>{pace.label}</span><i aria-hidden="true">+</i><span>{priority.label}</span><i aria-hidden="true">=</i><strong>{match.title}</strong>
        </div>

        <fieldset className="intersection-axis intersection-axis--priority">
          <legend><span>Axis B</span> Choose a priority</legend>
          <div>
            {content.priorities.map((item, index) => (
              <button
                type="button"
                key={item.id}
                aria-pressed={priorityId === item.id}
                onClick={() => setPriorityId(item.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{item.label}</strong>
                <small>{item.note}</small>
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="intersection-result">
        <figure>
          <img
            key={`${paceId}-${priorityId}`}
            src={match.imageUrl}
            alt={match.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span>Intersection / {paceId} × {priorityId}</span>
          <a href={match.sourceUrl} target="_blank" rel="noreferrer">{match.credit}</a>
        </figure>

        <article>
          <div><span>Hybrid collection</span><span>{String(match.count).padStart(2, "0")} homes</span></div>
          <h3>{match.title}</h3>
          <p>{match.summary}</p>
          <div className="intersection-result__places">
            <span>Where this takes shape</span>
            <div>{match.places.map((place) => <span key={place}>{place}</span>)}</div>
          </div>
          <dl>
            <div><dt>Preferred pace</dt><dd>{pace.label}</dd></div>
            <div><dt>Living priority</dt><dd>{priority.label}</dd></div>
          </dl>
          <a href={`/collections/${paceId}-${priorityId}`}>Explore this intersection <span aria-hidden="true">↗</span></a>
        </article>
      </div>
    </section>
  );
}

export default IntersectionIndex;
