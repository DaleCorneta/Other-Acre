import type { HomeContent } from "../types";

type JournalContent = HomeContent["journal"];

interface JournalEditionProps {
  content: JournalContent;
}

function JournalEdition({ content }: JournalEditionProps) {
  const [leadArticle, ...articles] = content.articles;

  return (
    <section className="journal-edition" aria-labelledby="journal-title">
      <div className="journal-edition__masthead">
        <span>Other / Acre Journal</span>
        <span>{content.issue}</span>
        <span>Ideas for living well in place</span>
      </div>

      <header className="journal-edition__heading">
        <div>
          <p className="section-eyebrow">{content.eyebrow}</p>
          <h2 id="journal-title">{content.heading}</h2>
        </div>
        <div>
          <p>{content.description}</p>
          <a href="/journal">Open the full journal <span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <div className="journal-desk">
        <article className="journal-lead">
          <a className="journal-lead__image" href={`/journal/${leadArticle.id}`}>
            <img
              src={leadArticle.imageUrl}
              alt={leadArticle.imageAlt}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
            <span>Cover story / 01</span>
          </a>
          <div className="journal-lead__body">
            <div className="journal-meta">
              <span>{leadArticle.category}</span>
              <span>{leadArticle.date}</span>
              <span>{leadArticle.readTime}</span>
            </div>
            <h3><a href={`/journal/${leadArticle.id}`}>{leadArticle.title}</a></h3>
            <p>{leadArticle.excerpt}</p>
            <footer>
              <a href={`/journal/${leadArticle.id}`}>Continue reading <span aria-hidden="true">↗</span></a>
              <a href={leadArticle.sourceUrl} target="_blank" rel="noreferrer">{leadArticle.credit}</a>
            </footer>
          </div>
        </article>

        <div className="journal-index">
          <div className="journal-index__label">
            <span>Also in this edition</span>
            <span>03 notes</span>
          </div>
          {articles.map((article, index) => (
            <article className="journal-note" key={article.id}>
              <a className="journal-note__image" href={`/journal/${article.id}`}>
                <img
                  src={article.imageUrl}
                  alt={article.imageAlt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
                <span>{String(index + 2).padStart(2, "0")}</span>
              </a>
              <div>
                <div className="journal-meta">
                  <span>{article.category}</span>
                  <span>{article.readTime}</span>
                </div>
                <h3><a href={`/journal/${article.id}`}>{article.title}</a></h3>
                <p>{article.excerpt}</p>
                <footer>
                  <a href={`/journal/${article.id}`}>Read note <span aria-hidden="true">↗</span></a>
                  <a href={article.sourceUrl} target="_blank" rel="noreferrer">{article.credit}</a>
                </footer>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default JournalEdition;
