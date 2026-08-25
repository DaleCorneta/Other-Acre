import type { FormEvent } from "react";

import type { SavedContent } from "../types";

type SavedClosingProps = {
  content: SavedContent["closing"];
  savedCount: number;
};

function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  window.location.assign("/contact?submitted=newsletter");
}

function SavedClosing({ content, savedCount }: SavedClosingProps) {
  return (
    <>
      <section className="saved-closing" aria-labelledby="saved-closing-title">
        <div className="saved-closing__atmosphere" aria-hidden="true">
          <span className="saved-closing__orbit" />
          <span className="saved-closing__count">{String(savedCount).padStart(2, "0")}<small>Saved now</small></span>
        </div>
        <div className="saved-closing__copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="saved-closing-title">{content.heading}</h2>
        </div>
        <div className="saved-closing__action">
          <p>{content.description}</p>
          <div>
            <a href={content.primaryAction.href}>{content.primaryAction.label} <span aria-hidden="true">↗</span></a>
            <a href={content.secondaryAction.href}>{content.secondaryAction.label} <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="site-footer__masthead">
          <a className="site-footer__brand" href="/" aria-label="Other Acre home"><span aria-hidden="true">OA</span><strong>Other / Acre</strong></a>
          <p>Homes chosen around real life.</p>
          <span>United States · Est. 2026</span>
        </div>
        <div className="site-footer__body">
          <form className="site-footer__newsletter" onSubmit={preventDemoSubmit}>
            <p>{content.newsletterHeading}</p><h2>{content.newsletterDescription}</h2>
            <label><span className="sr-only">Email address</span><input type="email" name="newsletterEmail" placeholder="Email address" autoComplete="email" /><button type="submit" aria-label="Join the field notes newsletter">→</button></label>
            <small>No clutter. One considered note each month.</small>
          </form>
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

export default SavedClosing;
