import { useState } from "react";

import type { ListingsContent } from "../types";

type ComparisonStudioProps = {
  content: ListingsContent["comparison"];
};

function ComparisonStudio({ content }: ComparisonStudioProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const [mode, setMode] = useState<"life" | "numbers">("life");
  const activeHome = content.items.find((item) => item.id === activeId) ?? content.items[0];
  const numberRows = [
    { label: "Est. monthly", key: "estimatedMonthly" as const },
    { label: "Property tax", key: "propertyTax" as const },
    { label: "HOA / dues", key: "hoa" as const },
    { label: "20% down", key: "downPayment" as const },
  ];

  return (
    <section className="comparison-studio" aria-labelledby="comparison-title">
      <div className="comparison-studio__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Three homes · One clearer decision</span>
        </div>
        <h2 id="comparison-title">{content.heading}</h2>
        <p>{content.description}</p>
      </div>

      <div className="comparison-studio__mode" aria-label="Choose comparison perspective">
        <button type="button" aria-pressed={mode === "life"} onClick={() => setMode("life")}>
          <span>01</span> Life signals
        </button>
        <button type="button" aria-pressed={mode === "numbers"} onClick={() => setMode("numbers")}>
          <span>02</span> Ownership numbers
        </button>
      </div>

      <div className="comparison-studio__workspace">
        <div className="comparison-studio__selector" role="tablist" aria-label="Homes to compare">
          {content.items.map((home, index) => (
            <button
              type="button"
              role="tab"
              key={home.id}
              aria-selected={activeId === home.id}
              aria-controls="comparison-portrait"
              onClick={() => setActiveId(home.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>
                <strong>{home.title}</strong>
                <small>{home.location}</small>
              </span>
              <span>{home.price}</span>
              <span aria-hidden="true">↗</span>
            </button>
          ))}
        </div>

        <figure className="comparison-studio__portrait" id="comparison-portrait" role="tabpanel">
          <img
            key={activeHome.id}
            src={activeHome.imageUrl}
            alt={activeHome.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <figcaption>
            <span>Selected perspective</span>
            <strong>{activeHome.bestFor}</strong>
          </figcaption>
          <a href={activeHome.sourceUrl} target="_blank" rel="noreferrer">{activeHome.credit}</a>
        </figure>

        <div className="comparison-studio__reading">
          <div className="comparison-studio__reading-head">
            <span>{mode === "life" ? "A life-centered reading" : "An illustrative cost reading"}</span>
            <strong>{activeHome.title}</strong>
            <p>{activeHome.note}</p>
          </div>

          {mode === "life" ? (
            <div className="comparison-studio__signals">
              {activeHome.lifeSignals.map((signal) => (
                <div key={signal.label}>
                  <div>
                    <span>{signal.label}</span>
                    <strong>{signal.value}</strong>
                  </div>
                  <span aria-label={`${signal.label}: ${signal.value} out of 100`}>
                    <span style={{ width: `${signal.value}%` }} />
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <dl className="comparison-studio__numbers">
              {numberRows.map((row) => (
                <div key={row.key}>
                  <dt>{row.label}</dt>
                  <dd>{activeHome.numbers[row.key]}</dd>
                </div>
              ))}
            </dl>
          )}

          <a href={`/listings/${activeHome.id}`}>Open full residence dossier <span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="comparison-studio__matrix" aria-label={`${mode === "life" ? "Life signal" : "Ownership number"} comparison`}>
        <div className="comparison-studio__matrix-heading">
          <span>{mode === "life" ? "Signal index / 100" : "Illustrative estimates"}</span>
          {content.items.map((home, index) => (
            <button type="button" key={home.id} onClick={() => setActiveId(home.id)}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {home.title}
            </button>
          ))}
        </div>

        {mode === "life"
          ? content.items[0].lifeSignals.map((signal, signalIndex) => (
              <div className="comparison-studio__matrix-row" key={signal.label}>
                <span>{signal.label}</span>
                {content.items.map((home) => (
                  <strong key={home.id} data-active={home.id === activeId}>
                    {home.lifeSignals[signalIndex].value}
                  </strong>
                ))}
              </div>
            ))
          : numberRows.map((row) => (
              <div className="comparison-studio__matrix-row" key={row.key}>
                <span>{row.label}</span>
                {content.items.map((home) => (
                  <strong key={home.id} data-active={home.id === activeId}>
                    {home.numbers[row.key]}
                  </strong>
                ))}
              </div>
            ))}
      </div>

      <p className="comparison-studio__disclaimer">{content.disclaimer}</p>
    </section>
  );
}

export default ComparisonStudio;
