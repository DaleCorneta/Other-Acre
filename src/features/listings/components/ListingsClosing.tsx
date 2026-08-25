import type { FormEvent } from "react";

import type { ListingsContent } from "../types";

type ListingsClosingProps = { content: ListingsContent["closing"] };

function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const kind = event.currentTarget.classList.contains("simple-search-alert") ? "saved-search" : "newsletter";
  window.location.assign(`/contact?submitted=${kind}`);
}

function ListingsClosing({ content }: ListingsClosingProps) {
  return (
    <>
      <section className="simple-listings-actions" aria-label="Continue your home search">
        <form className="simple-search-alert" onSubmit={preventDemoSubmit}>
          <div>
            <p className="eyebrow">Saved search</p>
            <h2>Get new matches, without the noise.</h2>
            <p>One considered email when homes matching your search become available.</p>
          </div>
          <label>
            <span>Email address</span>
            <input type="email" name="searchAlertEmail" placeholder="you@example.com" autoComplete="email" />
          </label>
          <button type="submit">Create alert <span aria-hidden="true">→</span></button>
        </form>

        <div className="simple-advisor-cta">
          <div>
            <p className="eyebrow">Need a second opinion?</p>
            <h2>Talk with an advisor who knows the place.</h2>
          </div>
          <p>Share what you are looking for and receive a personal response within one business day.</p>
          <a href={`mailto:${content.contact.email}`}>Contact the search desk <span aria-hidden="true">↗</span></a>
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

export default ListingsClosing;
