import { useLoaderData } from "react-router-dom";

import SiteHeader from "../../../components/layout/SiteHeader";
import JournalClosing from "../components/JournalClosing";
import type { JournalContent } from "../types";

function JournalPage() {
  const { hero, closing } = useLoaderData() as JournalContent;
  const [leadArticle, ...otherArticles] = hero.articles;

  return (
    <div className="site-shell journal-page">
      <SiteHeader />

      <main id="main-content">
        <section className="journal-opening" aria-labelledby="journal-page-title">
          <div className="journal-opening__atmosphere" aria-hidden="true">
            <span className="journal-opening__arc" />
            <span className="journal-opening__folio">OA—J / 001<small>Notes for living well</small></span>
          </div>

          <header className="journal-opening__header">
            <div className="journal-opening__issue">
              <p className="eyebrow">{hero.eyebrow}</p>
              <span>{hero.issue}</span>
            </div>
            <h1 id="journal-page-title">{hero.heading}</h1>
            <div className="journal-opening__introduction">
              <p>{hero.description}</p>
              <nav aria-label="Journal topics">
                {hero.topics.map((topic) => <a key={topic} href={`/journal?topic=${encodeURIComponent(topic.toLowerCase())}`}>{topic}</a>)}
              </nav>
            </div>
          </header>

          <div className="journal-opening__desk">
            <article className="journal-feature">
              <figure>
                <a href={`/journal/${leadArticle.id}`} aria-label={`Read ${leadArticle.title}`}>
                  <img src={leadArticle.imageUrl} alt={leadArticle.imageAlt} referrerPolicy="no-referrer" />
                </a>
                <span>Feature / 01</span>
                <a href={leadArticle.sourceUrl} target="_blank" rel="noreferrer">{leadArticle.credit}</a>
              </figure>
              <div className="journal-feature__body">
                <div className="journal-article-meta"><span>{leadArticle.category}</span><span>{leadArticle.readTime}</span></div>
                <h2><a href={`/journal/${leadArticle.id}`}>{leadArticle.title}</a></h2>
                <p>{leadArticle.excerpt}</p>
                <footer><span>{leadArticle.date}</span><a href={`/journal/${leadArticle.id}`}>Read the story <span aria-hidden="true">↗</span></a></footer>
              </div>
            </article>

            <div className="journal-opening__index">
              <div className="journal-opening__index-label"><span>More from this edition</span><span>03 field notes</span></div>
              {otherArticles.map((article, index) => (
                <article className="journal-index-card" key={article.id}>
                  <span>{String(index + 2).padStart(2, "0")}</span>
                  <div>
                    <div className="journal-article-meta"><span>{article.category}</span><span>{article.readTime}</span></div>
                    <h2><a href={`/journal/${article.id}`}>{article.title}</a></h2>
                    <footer><span>{article.date}</span><a href={`/journal/${article.id}`} aria-label={`Read ${article.title}`}>↗</a></footer>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <JournalClosing content={closing} />
    </div>
  );
}

export default JournalPage;
