import type { FormEvent } from "react";

import type { HomeContent } from "../types";

type ClosingInvitationProps = {
  content: HomeContent["closing"];
};

function preventDemoSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const kind = event.currentTarget.classList.contains("living-brief") ? "living-brief" : "newsletter";
  window.location.assign(`/contact?submitted=${kind}`);
}

function ClosingInvitation({ content }: ClosingInvitationProps) {
  return (
    <>
      <section className="closing-invitation" aria-labelledby="closing-title">
        <div className="closing-invitation__orbit" aria-hidden="true">
          <span>Place</span>
          <span>Ritual</span>
          <span>Possibility</span>
        </div>

        <div className="closing-invitation__heading">
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="closing-title">{content.heading}</h2>
          <p>{content.description}</p>
        </div>

        <form className="living-brief" onSubmit={preventDemoSubmit}>
          <div className="living-brief__step">
            <span>01</span>
            <fieldset>
              <legend>What brings you here?</legend>
              <div className="living-brief__intents">
                {content.intents.map((intent, index) => (
                  <label key={intent.id}>
                    <input
                      type="radio"
                      name="journey"
                      value={intent.id}
                      defaultChecked={index === 0}
                    />
                    <span>{intent.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="living-brief__step living-brief__step--prompt">
            <span>02</span>
            <label>
              <span>{content.promptLabel}</span>
              <textarea
                name="livingBrief"
                rows={3}
                placeholder={content.promptPlaceholder}
              />
            </label>
          </div>

          <div className="living-brief__step living-brief__step--contact">
            <span>03</span>
            <label>
              <span>Where should we reply?</span>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </label>
            <button type="submit">
              <span>Send my living brief</span>
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <p className="living-brief__note">
            <span aria-hidden="true" />
            {content.responseNote}
          </p>
        </form>
      </section>

      <footer className="site-footer">
        <div className="site-footer__masthead">
          <a className="site-footer__brand" href="/" aria-label="Other Acre home">
            <span aria-hidden="true">OA</span>
            <strong>Other / Acre</strong>
          </a>
          <p>Homes chosen around real life.</p>
          <span>United States · Est. 2026</span>
        </div>

        <div className="site-footer__body">
          <form className="site-footer__newsletter" onSubmit={preventDemoSubmit}>
            <p>{content.newsletterHeading}</p>
            <h2>{content.newsletterDescription}</h2>
            <label>
              <span className="sr-only">Email address</span>
              <input
                type="email"
                name="newsletterEmail"
                placeholder="Email address"
                autoComplete="email"
              />
              <button type="submit" aria-label="Join the field notes newsletter">→</button>
            </label>
            <small>No clutter. One considered note each month.</small>
          </form>

          <nav className="site-footer__navigation" aria-label="Footer navigation">
            {content.linkGroups.map((group) => (
              <div key={group.label}>
                <p>{group.label}</p>
                {group.links.map((link) => (
                  <a key={link.label} href={link.href}>{link.label}</a>
                ))}
              </div>
            ))}
          </nav>

          <address className="site-footer__contact">
            <p>Start a conversation</p>
            <a href={`mailto:${content.contact.email}`}>{content.contact.email}</a>
            <a href={content.contact.phoneHref}>{content.contact.phone}</a>
            <span>{content.contact.officeHours}</span>
          </address>
        </div>

        <div className="site-footer__base">
          <p>{content.copyright}</p>
          <div>
            {content.legal.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </div>
          <div>
            {content.social.map((link) => (
              <a key={link.label} href={link.href}>{link.label}</a>
            ))}
          </div>
          <a href="#main-content">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}

export default ClosingInvitation;
