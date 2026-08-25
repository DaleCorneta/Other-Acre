import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import type { ShowcaseDestination } from "../types";

function ShowcaseDestinationPage() {
  const content = useLoaderData() as ShowcaseDestination;
  const pageCode = content.eyebrow.split("·")[0].trim();

  return (
    <div className="site-shell showcase-destination-page">
      <SiteHeader />
      <main id="main-content">
        <section className="showcase-destination showcase-destination--refined" aria-labelledby="showcase-destination-title">
          <div className="showcase-destination__atmosphere" aria-hidden="true">
            <span className="showcase-destination__arc" />
            <span className="showcase-destination__axis" />
            <span className="showcase-destination__signal" />
          </div>

          <div className="showcase-destination__rail">
            <a href={content.secondaryAction.href}>← {content.secondaryAction.label}</a>
            <span>{pageCode}</span>
            <span>Other / Acre · USA</span>
          </div>

          <div className="showcase-destination__stage">
            <header className="showcase-destination__copy">
              <div className="showcase-destination__kicker">
                <p className="eyebrow">{content.eyebrow}</p>
                <span aria-hidden="true">OA / 26</span>
              </div>
              <h1 id="showcase-destination-title">{content.title}</h1>
              <p>{content.description}</p>
            </header>

            {content.imageUrl && (
              <figure className="showcase-destination__image">
                <div className="showcase-destination__image-frame">
                  <img src={content.imageUrl} alt={content.imageAlt ?? ""} referrerPolicy="no-referrer" />
                </div>
                <figcaption>
                  <span>Field image / {pageCode}</span>
                  {content.sourceUrl && <a href={content.sourceUrl} target="_blank" rel="noreferrer">{content.credit} ↗</a>}
                </figcaption>
              </figure>
            )}
          </div>

          <div className="showcase-destination__record">
            <div className="showcase-destination__facts">
              <p>At a glance</p>
              <dl>{content.facts.map((fact, index) => <div key={`${fact.label}-${index}`}><dt>{String(index + 1).padStart(2, "0")} / {fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
            </div>
            <aside className="showcase-destination__note">
              <span aria-hidden="true">✦</span>
              <div><p>Other Acre note</p><strong>{content.note}</strong></div>
            </aside>
          </div>

          <footer className="showcase-destination__closing">
            <div><span>Ready when you are</span><p>A considered next step, without the pressure.</p></div>
            <div className="showcase-destination__actions">
              <a href={content.primaryAction.href}>{content.primaryAction.label} <span aria-hidden="true">↗</span></a>
              <a href={content.secondaryAction.href}>{content.secondaryAction.label} <span aria-hidden="true">→</span></a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
}

export default ShowcaseDestinationPage;
