import { useState, type FormEvent } from "react";

import type { ListingsContent } from "../types";

type SearchSignalProps = {
  content: ListingsContent["searchSignal"];
};

function SearchSignal({ content }: SearchSignalProps) {
  const [place, setPlace] = useState(content.places[0]);
  const [priceRange, setPriceRange] = useState(content.priceRanges[0]);
  const [priorities, setPriorities] = useState<Set<string>>(
    () => new Set(content.priorities.slice(0, 2)),
  );
  const [cadence, setCadence] = useState(content.cadences[1].id);

  function togglePriority(priority: string) {
    setPriorities((current) => {
      const next = new Set(current);
      if (next.has(priority)) next.delete(priority);
      else if (next.size < 3) next.add(priority);
      return next;
    });
  }

  function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
  }

  const activeCadence = content.cadences.find((item) => item.id === cadence) ?? content.cadences[0];
  const prioritySummary = priorities.size > 0 ? Array.from(priorities).join(" + ") : "Open to a new perspective";

  return (
    <section className="search-signal" aria-labelledby="signal-title">
      <div className="search-signal__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Saved search, reimagined</span>
        </div>
        <h2 id="signal-title">{content.heading}</h2>
        <p>{content.description}</p>
      </div>

      <div className="search-signal__workspace">
        <form className="search-signal__form" onSubmit={preventDemoSubmit}>
          <div className="search-signal__form-heading">
            <span>Compose your signal</span>
            <strong>Four small decisions.</strong>
          </div>

          <div className="search-signal__row">
            <span>01</span>
            <label>
              <span>Start with a place</span>
              <select name="place" value={place} onChange={(event) => setPlace(event.target.value)}>
                {content.places.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <div className="search-signal__row">
            <span>02</span>
            <label>
              <span>Set a comfortable range</span>
              <select name="priceRange" value={priceRange} onChange={(event) => setPriceRange(event.target.value)}>
                {content.priceRanges.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <fieldset className="search-signal__row search-signal__priorities">
            <span>03</span>
            <div>
              <legend>Choose up to three priorities</legend>
              <div>
                {content.priorities.map((priority) => (
                  <button
                    type="button"
                    key={priority}
                    aria-pressed={priorities.has(priority)}
                    onClick={() => togglePriority(priority)}
                  >
                    {priority}<span aria-hidden="true">{priorities.has(priority) ? "•" : "+"}</span>
                  </button>
                ))}
              </div>
            </div>
            {Array.from(priorities).map((priority) => (
              <input key={priority} type="hidden" name="priorities" value={priority} />
            ))}
          </fieldset>

          <fieldset className="search-signal__row search-signal__cadence">
            <span>04</span>
            <div>
              <legend>Choose the rhythm</legend>
              {content.cadences.map((item) => (
                <label key={item.id}>
                  <input
                    type="radio"
                    name="cadence"
                    value={item.id}
                    checked={cadence === item.id}
                    onChange={() => setCadence(item.id)}
                  />
                  <span>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="search-signal__submit">
            <label>
              <span>Email for your field signal</span>
              <input type="email" name="email" placeholder="you@example.com" autoComplete="email" />
            </label>
            <button type="submit">Save this signal <span aria-hidden="true">↗</span></button>
          </div>
          <p>{content.privacyNote}</p>
        </form>

        <aside className="signal-card" aria-live="polite">
          <div className="signal-card__top">
            <span>Other / Acre</span>
            <span>Field signal 001</span>
          </div>

          <div className="signal-card__pulse" aria-hidden="true">
            <span />
            <span />
            <span />
            <i />
          </div>

          <div className="signal-card__summary">
            <span>Your living brief</span>
            <h3>{prioritySummary}.</h3>
            <p>Looking in <strong>{place}</strong>, within <strong>{priceRange.toLowerCase()}</strong>.</p>
          </div>

          <dl>
            <div><dt>Signal strength</dt><dd>{priorities.size === 3 ? "Focused" : priorities.size === 2 ? "Balanced" : "Open"}</dd></div>
            <div><dt>Delivery</dt><dd>{activeCadence.label}</dd></div>
            <div><dt>Current matches</dt><dd>{Math.max(4, 19 - priorities.size * 4)}</dd></div>
          </dl>

          <blockquote>“{content.advisorNote}”</blockquote>
          <div className="signal-card__footer">
            <span>Ready for activation</span>
            <span aria-hidden="true">OA / 26</span>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default SearchSignal;
