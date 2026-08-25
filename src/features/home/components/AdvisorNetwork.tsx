import { useEffect, useState } from "react";

import type { HomeContent } from "../types";

type AdvisorsContent = HomeContent["advisors"];

interface AdvisorNetworkProps {
  content: AdvisorsContent;
}

function AdvisorNetwork({ content }: AdvisorNetworkProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const activeIndex = content.items.findIndex((advisor) => advisor.id === activeId);
  const activeAdvisor = content.items[activeIndex];

  useEffect(() => {
    content.items.forEach(({ imageUrl }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = imageUrl;
    });
  }, [content.items]);

  return (
    <section className="advisor-network" aria-labelledby="advisor-network-title">
      <header className="advisor-network__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="advisor-network-title">{content.heading}</h2>
        </div>
        <div>
          <p>{content.description}</p>
          <dl>
            <div><dt>Advisors</dt><dd>{String(content.networkSize).padStart(2, "0")}</dd></div>
            <div><dt>Regions</dt><dd>{String(content.regions).padStart(2, "0")}</dd></div>
          </dl>
        </div>
      </header>

      <div className="correspondence-desk">
        <div className="advisor-contact-sheet" aria-label="Choose a regional advisor">
          {content.items.map((advisor, index) => {
            const isActive = advisor.id === activeId;
            return (
              <button
                type="button"
                data-active={isActive}
                aria-pressed={isActive}
                aria-label={`View ${advisor.name}, ${advisor.region}`}
                key={advisor.id}
                onClick={() => setActiveId(advisor.id)}
              >
                <img src={advisor.imageUrl} alt="" decoding="async" referrerPolicy="no-referrer" />
                <span className="advisor-contact-sheet__shade" aria-hidden="true" />
                <span className="advisor-contact-sheet__number">{String(index + 1).padStart(2, "0")}</span>
                <span className="advisor-contact-sheet__label">
                  <strong>{advisor.name}</strong>
                  <small>{advisor.region}</small>
                </span>
                <span className="advisor-contact-sheet__mark" aria-hidden="true">{isActive ? "●" : "+"}</span>
              </button>
            );
          })}
        </div>

        <article className="advisor-dossier" aria-live="polite">
          <div className="advisor-dossier__identity">
            <span>Advisor dossier / {String(activeIndex + 1).padStart(2, "0")}</span>
            <h3>{activeAdvisor.name}</h3>
            <p>{activeAdvisor.role} · Based in {activeAdvisor.base}</p>
          </div>

          <blockquote>“{activeAdvisor.approach}”</blockquote>

          <div className="advisor-dossier__coverage">
            <div>
              <span>Local coverage</span>
              <ul>{activeAdvisor.coverage.map((place) => <li key={place}>{place}</li>)}</ul>
            </div>
            <div>
              <span>Best placed for</span>
              <ul>{activeAdvisor.specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}</ul>
            </div>
          </div>

          <footer>
            <div><span>Current desk status</span><strong>{activeAdvisor.availability}</strong><small>{activeAdvisor.responseTime}</small></div>
            <div>
              <a href={`/advisors/${activeAdvisor.id}`}>View full profile</a>
              <a href={`/contact?advisor=${activeAdvisor.id}`}>Start a conversation <span aria-hidden="true">↗</span></a>
            </div>
          </footer>
        </article>

        <a className="advisor-dossier__credit" href={activeAdvisor.sourceUrl} target="_blank" rel="noreferrer">
          {activeAdvisor.credit}
        </a>
      </div>
    </section>
  );
}

export default AdvisorNetwork;
