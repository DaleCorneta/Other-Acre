import type { FormEvent } from "react";

import type { PropertyDetailsContent } from "../types";

type PropertyClosingProps = {
  content: PropertyDetailsContent["closing"];
  propertyId: string;
};

function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const propertyId = String(data.get("propertyId") ?? "");
  const kind = event.currentTarget.classList.contains("property-viewing-form") ? "viewing" : "newsletter";
  window.location.assign(`/contact?submitted=${kind}&property=${encodeURIComponent(propertyId)}`);
}

function PropertyClosing({ content, propertyId }: PropertyClosingProps) {
  return (
    <>
      <section className="property-closing" aria-labelledby="property-closing-title">
        <div className="property-closing__atmosphere" aria-hidden="true">
          <span className="property-closing__orbit" />
          <span className="property-closing__stamp">OA<small>Visit / 05</small></span>
        </div>

        <div className="property-closing__copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="property-closing-title">{content.heading}</h2>
          <p>{content.description}</p>
        </div>

        <form className="property-viewing-form" onSubmit={preventDemoSubmit}>
          <input type="hidden" name="propertyId" value={propertyId} />
          <div className="property-viewing-form__row">
            <label><span>Your name</span><input type="text" name="name" placeholder="Full name" autoComplete="name" required /></label>
            <label><span>Email address</span><input type="email" name="email" placeholder="you@example.com" autoComplete="email" required /></label>
          </div>
          <div className="property-viewing-form__row">
            <label><span>Phone, optional</span><input type="tel" name="phone" placeholder="+1 000 000 0000" autoComplete="tel" /></label>
            <label><span>Preferred timing</span><select name="preferredTiming" defaultValue=""><option value="" disabled>Choose a window</option>{content.timings.map((timing) => <option key={timing} value={timing}>{timing}</option>)}</select></label>
          </div>
          <label><span>Anything we should know?</span><textarea name="message" rows={3} placeholder="Questions, access needs, or what you would like to understand during the visit." /></label>
          <div className="property-viewing-form__submit">
            <small>{content.responseNote}</small>
            <button type="submit">Request the viewing <span aria-hidden="true">→</span></button>
          </div>
        </form>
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

export default PropertyClosing;
