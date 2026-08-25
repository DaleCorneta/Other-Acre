import type { FormEvent } from "react";

import type { JournalContent } from "../types";

type JournalClosingProps = { content: JournalContent["closing"] };

function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  window.location.assign("/contact?submitted=journal");
}

function JournalClosing({ content }: JournalClosingProps) {
  return (
    <>
      <section className="journal-closing" aria-labelledby="journal-closing-title">
        <div className="journal-closing__mark" aria-hidden="true"><span>OA</span><small>01 / 12</small></div>
        <div className="journal-closing__copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="journal-closing-title">{content.heading}</h2>
        </div>
        <form className="journal-closing__form" onSubmit={preventDemoSubmit}>
          <p>{content.description}</p>
          <label>
            <span>{content.inputLabel}</span>
            <input type="email" name="journalEmail" placeholder={content.inputPlaceholder} autoComplete="email" required />
          </label>
          <button type="submit">{content.submitLabel} <span aria-hidden="true">→</span></button>
          <small>{content.privacyNote}</small>
        </form>
      </section>

      <footer className="site-footer journal-site-footer">
        <div className="site-footer__masthead">
          <a className="site-footer__brand" href="/" aria-label="Other Acre home"><span aria-hidden="true">OA</span><strong>Other / Acre</strong></a>
          <p>Homes chosen around real life.</p>
          <span>United States · Est. 2026</span>
        </div>
        <div className="site-footer__body">
          <div className="journal-site-footer__statement">
            <p>Our point of view</p>
            <h2>Clarity before urgency.</h2>
            <span>Thoughtful homes, useful context, and fewer reasons to rush.</span>
          </div>
          <nav className="site-footer__navigation" aria-label="Footer navigation">
            {content.linkGroups.map((group) => <div key={group.label}><p>{group.label}</p>{group.links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}</div>)}
          </nav>
          <address className="site-footer__contact"><p>Start a conversation</p><a href={`mailto:${content.contact.email}`}>{content.contact.email}</a><a href={content.contact.phoneHref}>{content.contact.phone}</a><span>{content.contact.officeHours}</span></address>
        </div>
        <div className="site-footer__base">
          <p>{content.copyright}</p><div>{content.legal.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}</div><div>{content.social.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}</div><a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default JournalClosing;
