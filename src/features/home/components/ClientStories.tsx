import { useEffect, useState } from "react";

import type { HomeContent } from "../types";

type StoriesContent = HomeContent["stories"];

interface ClientStoriesProps {
  content: StoriesContent;
}

function ClientStories({ content }: ClientStoriesProps) {
  const [activeId, setActiveId] = useState(content.items[0].id);
  const activeIndex = content.items.findIndex((story) => story.id === activeId);
  const activeStory = content.items[activeIndex];

  useEffect(() => {
    content.items.forEach(({ imageUrl }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = imageUrl;
    });
  }, [content.items]);

  return (
    <section className="client-stories" aria-labelledby="client-stories-title">
      <header className="client-stories__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="client-stories-title">{content.heading}</h2>
        </div>
        <p>{content.description}</p>
      </header>

      <div className="story-ledger">
        <div className="story-ledger__portrait">
          <img
            key={activeStory.id}
            src={activeStory.imageUrl}
            alt={activeStory.imageAlt}
            decoding="async"
            referrerPolicy="no-referrer"
          />
          <span className="story-ledger__folio" aria-hidden="true">
            Story {String(activeIndex + 1).padStart(2, "0")} / {String(content.items.length).padStart(2, "0")}
          </span>
          <a href={activeStory.sourceUrl} target="_blank" rel="noreferrer">
            {activeStory.credit}
          </a>
        </div>

        <article className="story-ledger__entry" aria-live="polite">
          <div className="story-ledger__identity">
            <span>{activeStory.journey}</span>
            <strong>{activeStory.names}</strong>
          </div>

          <blockquote>“{activeStory.quote}”</blockquote>

          <dl className="story-ledger__route">
            <div><dt>From</dt><dd>{activeStory.from}</dd></div>
            <span aria-hidden="true">→</span>
            <div><dt>To</dt><dd>{activeStory.to}</dd></div>
            <div><dt>Search</dt><dd>{activeStory.duration}</dd></div>
          </dl>

          <div className="story-ledger__notes">
            {activeStory.notes.map((note, index) => (
              <div key={note.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div><strong>{note.label}</strong><p>{note.detail}</p></div>
              </div>
            ))}
          </div>

          <footer>
            <div><span>Where they landed</span><strong>{activeStory.result}</strong></div>
            <a href={`/stories/${activeStory.id}`}>Read the full field note <span aria-hidden="true">↗</span></a>
          </footer>
        </article>

        <nav className="story-ledger__index" aria-label="Choose a client story">
          {content.items.map((story, index) => {
            const isActive = story.id === activeId;
            return (
              <button
                type="button"
                key={story.id}
                data-active={isActive}
                aria-pressed={isActive}
                onClick={() => setActiveId(story.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span><strong>{story.names}</strong><small>{story.journey}</small></span>
                <span aria-hidden="true">{isActive ? "—" : "+"}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
}

export default ClientStories;
