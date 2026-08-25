import type { AboutContent } from "../types";

type AboutProcessProps = { content: AboutContent["process"] };

function AboutProcess({ content }: AboutProcessProps) {
  return (
    <section className="about-process" aria-labelledby="about-process-title">
      <div className="about-process__atmosphere" aria-hidden="true">
        <span className="about-process__route" />
        <span className="about-process__notation">01—03<small>A measured path</small></span>
      </div>

      <header className="about-process__heading">
        <div>
          <p className="eyebrow">{content.eyebrow}</p>
          <span>Three stages · One shared brief</span>
        </div>
        <h2 id="about-process-title">{content.heading}</h2>
        <p>{content.description}</p>
      </header>

      <div className="about-process__stages">
        {content.stages.map((stage, index) => (
          <article key={stage.id}>
            <div className="about-process__stage-index">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <i aria-hidden="true" />
            </div>
            <p>{stage.verb}</p>
            <h3>{stage.title}</h3>
            <div className="about-process__stage-copy">
              <p>{stage.description}</p>
              <span><small>What you leave with</small>{stage.outcome}</span>
            </div>
          </article>
        ))}
      </div>

      <blockquote>“{content.closingNote}”</blockquote>
    </section>
  );
}

export default AboutProcess;
