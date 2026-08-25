import { useEffect, useState, type KeyboardEvent } from "react";
import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import AffordabilityStudio from "../components/AffordabilityStudio";
import AdvisorNetwork from "../components/AdvisorNetwork";
import ClientStories from "../components/ClientStories";
import ClosingInvitation from "../components/ClosingInvitation";
import FindByFeeling from "../components/FindByFeeling";
import JournalEdition from "../components/JournalEdition";
import MoveJourney from "../components/MoveJourney";
import PlaceDecoder from "../components/PlaceDecoder";
import SelectedResidences from "../components/SelectedResidences";
import type { HomeContent } from "../types";

function HomePage() {
  const { hero, feelings, listings, places, journeys, affordability, stories, journal, advisors, closing } = useLoaderData() as HomeContent;
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const activeScene = hero.images[activeSceneIndex];
  const inactiveScenes = hero.images
    .map((image, index) => ({ image, index }))
    .filter(({ index }) => index !== activeSceneIndex);

  useEffect(() => {
    hero.images.forEach(({ url }) => {
      const image = new Image();
      image.decoding = "async";
      image.src = url;
      void image.decode().catch(() => undefined);
    });
  }, [hero.images]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isAutoPlaying || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSceneIndex((current) => (current + 1) % hero.images.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [hero.images.length, isAutoPlaying]);

  function moveScene(direction: number) {
    setActiveSceneIndex(
      (current) => (current + direction + hero.images.length) % hero.images.length,
    );
  }

  function handleSceneKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveScene(-1);
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveScene(1);
    }
  }

  return (
    <div className="site-shell">
      <SiteHeader />

      <main id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__intro">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title">{hero.heading}</h1>
            <p className="hero__lede">{hero.description}</p>
            <div className="hero__moods" aria-label="Popular ways to search">
              <span>Browse by perspective</span>
              {hero.moods.map((mood, index) => (
                <a href={`/collections?mood=${encodeURIComponent(mood)}`} key={mood}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {mood}
                </a>
              ))}
            </div>
          </div>

          <figure className="hero__primary-image">
            <img
              key={activeScene.id}
              src={activeScene.url}
              alt={activeScene.alt}
              fetchPriority="high"
              referrerPolicy="no-referrer"
            />
            <figcaption>
              <span>{activeScene.label}</span>
              <a href={activeScene.sourceUrl} target="_blank" rel="noreferrer">
                {activeScene.credit}
              </a>
            </figcaption>
          </figure>

          <div
            className="hero__secondary-images"
            aria-label="Choose another featured residence"
            data-auto-playing={isAutoPlaying}
            onKeyDown={handleSceneKeyDown}
          >
            {inactiveScenes.map(({ image, index }) => (
              <figure key={image.id}>
                <button
                  type="button"
                  className="hero__scene-button"
                  aria-label={`Show ${image.title} in ${image.location}`}
                  onClick={() => setActiveSceneIndex(index)}
                >
                  <img
                    src={image.url}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span className="hero__scene-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
                <figcaption>
                  <a href={image.sourceUrl} target="_blank" rel="noreferrer">
                    {image.credit}
                  </a>
                </figcaption>
              </figure>
            ))}
            <div className="hero__scene-controls" key={activeScene.id}>
              <button type="button" onClick={() => moveScene(-1)} aria-label="Previous scene">
                ←
              </button>
              <span aria-live={isAutoPlaying ? "off" : "polite"}>
                {String(activeSceneIndex + 1).padStart(2, "0")} / {String(hero.images.length).padStart(2, "0")}
              </span>
              <button type="button" onClick={() => moveScene(1)} aria-label="Next scene">
                →
              </button>
              <button
                type="button"
                onClick={() => setIsAutoPlaying((current) => !current)}
                aria-label={isAutoPlaying ? "Pause automatic scene changes" : "Resume automatic scene changes"}
              >
                <span aria-hidden="true">{isAutoPlaying ? "Ⅱ" : "▶"}</span>
              </button>
            </div>
          </div>

          <div className="hero__coordinates">
            <span>{activeScene.location}</span>
            <span>{activeScene.coordinates}</span>
          </div>

          <a href={`/listings/${activeScene.id}`} className="hero__tour">
            <span className="hero__tour-play" aria-hidden="true">▶</span>
            <span>
              <strong>Step inside</strong>
              60-second property film
            </span>
          </a>

          <dl className="hero__metrics" aria-label="Other Acre at a glance">
            {hero.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero__feature-card" aria-live={isAutoPlaying ? "off" : "polite"}>
            <p>{activeScene.label}</p>
            <div>
              <h2>{activeScene.title}</h2>
              <span>{activeScene.location}</span>
            </div>
            <div>
              <strong>{activeScene.price}</strong>
              <a href={`/listings/${activeScene.id}`}>View residence <span aria-hidden="true">↗</span></a>
            </div>
          </div>

          <form className="discovery-bar" action="/listings" method="get">
            <fieldset className="discovery-bar__intent">
              <legend className="sr-only">I am looking to</legend>
              <label>
                <input type="radio" name="intent" value="buy" defaultChecked />
                <span>Buy</span>
              </label>
              <label>
                <input type="radio" name="intent" value="rent" />
                <span>Rent</span>
              </label>
            </fieldset>

            <label className="discovery-bar__query">
              <span>Place or feeling</span>
              <input
                type="search"
                name="query"
                placeholder={hero.searchPlaceholder}
                autoComplete="off"
              />
            </label>

            <a href="/listings?homeType=all" className="discovery-bar__filter">
              <span>Home type</span>
              <strong>Any kind <span aria-hidden="true">+</span></strong>
            </a>

            <button type="submit" className="discovery-bar__submit">
              <span>Explore homes</span>
              <span aria-hidden="true">↗</span>
            </button>
          </form>

          <div className="hero__aside-note">
            <span aria-hidden="true" />
            <p>{hero.aside}</p>
          </div>
        </section>

        <FindByFeeling content={feelings} />
        <SelectedResidences content={listings} />
        <PlaceDecoder content={places} />
        <MoveJourney content={journeys} />
        <AffordabilityStudio content={affordability} />
        <ClientStories content={stories} />
        <JournalEdition content={journal} />
        <AdvisorNetwork content={advisors} />
      </main>
      <ClosingInvitation content={closing} />
    </div>
  );
}

export default HomePage;
