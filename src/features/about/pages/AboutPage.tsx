import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import AboutClosing from "../components/AboutClosing";
import AboutProcess from "../components/AboutProcess";
import type { AboutContent } from "../types";

function AboutPage() {
  const { hero, process, closing } = useLoaderData() as AboutContent;

  return (
    <div className="site-shell about-page">
      <SiteHeader />

      <main id="main-content">
        <section className="about-opening" aria-labelledby="about-page-title">
          <div className="about-opening__atmosphere" aria-hidden="true">
            <span className="about-opening__orbit" />
            <span className="about-opening__coordinate">OA—US / 2026<small>A different point of view</small></span>
          </div>

          <header className="about-opening__header">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="about-page-title">{hero.heading}</h1>
            <div className="about-opening__introduction">
              <span>Our premise</span>
              <p>{hero.description}</p>
            </div>
          </header>

          <div className="about-opening__portrait">
            <figure>
              <img src={hero.imageUrl} alt={hero.imageAlt} referrerPolicy="no-referrer" />
              <span aria-hidden="true">The conversation before the search</span>
              <a href={hero.sourceUrl} target="_blank" rel="noreferrer">{hero.credit}</a>
            </figure>

            <div className="about-opening__principles" aria-label="Our core principles">
              {hero.principles.map((principle, index) => (
                <article key={principle.id}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div><h2>{principle.label}</h2><p>{principle.statement}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <AboutProcess content={process} />
      </main>
      <AboutClosing content={closing} />
    </div>
  );
}

export default AboutPage;
