import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import type { CollectionsContent } from "../types";

function CollectionsPage() {
  const { hero } = useLoaderData() as CollectionsContent;

  return (
    <div className="site-shell collections-page collections-page--simplified">
      <SiteHeader />

      <main id="main-content">
        <section className="collections-simple" aria-labelledby="collections-title">
          <div className="collections-simple__atmosphere" aria-hidden="true">
            <span className="collections-simple__orbit" />
            <span className="collections-simple__datum" />
            <span className="collections-simple__coordinates">Edition 01 · United States<small>Five ways to begin</small></span>
          </div>

          <div className="collections-simple__heading">
            <div>
              <p className="eyebrow">Lifestyle collections</p>
              <span>{hero.edition}</span>
            </div>
            <h1 id="collections-title">Find homes by how you want to live.</h1>
            <p>Five clear starting points for exploring homes across America. Choose the one that feels closest to the life you have in mind.</p>
          </div>

          <div className="collections-simple__grid">
            {hero.items.map((item, index) => (
              <article className="simple-collection-card" key={item.id}>
                <figure>
                  <a href={`/collections/${item.id}`} aria-label={`Explore ${item.title}`}>
                    <img
                      src={item.imageUrl}
                      alt={item.imageAlt}
                      loading={index < 3 ? "eager" : "lazy"}
                      referrerPolicy="no-referrer"
                    />
                  </a>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <a href={item.sourceUrl} target="_blank" rel="noreferrer">{item.credit}</a>
                </figure>

                <div className="simple-collection-card__body">
                  <div>
                    <h2><a href={`/collections/${item.id}`}>{item.title}</a></h2>
                    <span>{item.count} homes</span>
                  </div>
                  <p>{item.premise}</p>
                  <div className="simple-collection-card__places">
                    {item.places.slice(0, 3).map((place) => <span key={place}>{place}</span>)}
                  </div>
                  <a href={`/collections/${item.id}`}>View collection <span aria-hidden="true">↗</span></a>
                </div>
              </article>
            ))}

            <aside className="collections-simple__fallback">
              <span aria-hidden="true">OA</span>
              <div>
                <p>Prefer to browse without a theme?</p>
                <h2>See every available residence.</h2>
              </div>
              <a href="/listings">Browse all homes <span aria-hidden="true">→</span></a>
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}

export default CollectionsPage;
