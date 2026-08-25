import { useEffect, useState } from "react";

import type { HomeContent } from "../types";

type JourneyContent = HomeContent["journeys"];

interface MoveJourneyProps {
  content: JourneyContent;
}

function MoveJourney({ content }: MoveJourneyProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const [activeStep, setActiveStep] = useState(0);
  const activeJourney = content.items.find((item) => item.id === activeId) ?? content.items[0];

  useEffect(() => {
    content.items.forEach(({ imageUrl }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = imageUrl;
    });
  }, [content.items]);

  function selectJourney(id: string) {
    setActiveId(id);
    setActiveStep(0);
  }

  return (
    <section className="move-journey" aria-labelledby="move-journey-title">
      <header className="move-journey__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="move-journey-title">{content.heading}</h2>
        </div>
        <p>{content.description}</p>
      </header>

      <div className="journey-board">
        <div className="journey-board__tabs" role="tablist" aria-label="Choose your move">
          {content.items.map((journey, index) => {
            const isActive = journey.id === activeId;
            return (
              <button
                type="button"
                role="tab"
                id={`journey-tab-${journey.id}`}
                aria-selected={isActive}
                aria-controls="journey-panel"
                data-active={isActive}
                key={journey.id}
                onClick={() => selectJourney(journey.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{journey.label}</strong>
                <span aria-hidden="true">{isActive ? "●" : "○"}</span>
              </button>
            );
          })}
        </div>

        <div
          className="journey-board__panel"
          id="journey-panel"
          role="tabpanel"
          aria-labelledby={`journey-tab-${activeJourney.id}`}
        >
          <div className="journey-board__portrait">
            <img
              key={activeJourney.id}
              src={activeJourney.imageUrl}
              alt={activeJourney.imageAlt}
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span className="journey-board__stamp">Other / Acre<br />Field support</span>
            <div className="journey-board__portrait-copy">
              <span>Your starting point</span>
              <h3>{activeJourney.title}</h3>
              <p>{activeJourney.description}</p>
            </div>
            <a href={activeJourney.sourceUrl} target="_blank" rel="noreferrer">
              {activeJourney.credit}
            </a>
          </div>

          <div className="journey-board__route">
            <div className="journey-board__route-head">
              <span>Three clear moves</span>
              <p>{activeJourney.promise}</p>
            </div>

            <div className="journey-steps">
              {activeJourney.steps.map((step, index) => {
                const isActive = activeStep === index;
                return (
                  <article className="journey-step" data-active={isActive} key={step.title}>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActiveStep(index)}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{step.title}</strong>
                      <span aria-hidden="true">{isActive ? "−" : "+"}</span>
                    </button>
                    <div className="journey-step__detail">
                      <p>{step.detail}</p>
                      <span><small>You leave with</small>{step.deliverable}</span>
                    </div>
                  </article>
                );
              })}
            </div>

            <footer className="journey-board__footer">
              <div><span>Your team</span><strong>{activeJourney.advisor}</strong></div>
              <div><span>First response</span><strong>{activeJourney.responseTime}</strong></div>
              <a href={`/services/${activeJourney.id}`}>Begin this conversation <span aria-hidden="true">↗</span></a>
            </footer>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MoveJourney;
