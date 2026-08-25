import { useEffect, useState } from "react";

import ThemeToggle from "../ui/ThemeToggle";

const navigation = [
  { label: "Residences", href: "/listings" },
  { label: "Collections", href: "/collections" },
  { label: "Places", href: "/places" },
  { label: "Journal", href: "/journal" },
  { label: "About", href: "/about" },
];

function Brand() {
  return (
    <a className="site-header__brand" href="/" aria-label="Other Acre home">
      <span className="brand-mark" aria-hidden="true">
        OA
      </span>
      <span className="brand-name">
        Other<span>/</span>Acre
      </span>
    </a>
  );
}

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    document.body.style.overflow = "hidden";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMenuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="site-header__rail">
          <Brand />

          <nav className="site-header__nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-header__actions">
            <ThemeToggle />
            <a className="workspace-link" href="/admin" aria-label="Open the Other Acre admin dashboard">
              <span aria-hidden="true">▦</span>
              <strong>Dashboard</strong>
            </a>
            <a className="saved-link" href="/saved" aria-label="Saved homes, 3 items">
              <span aria-hidden="true">♡</span>
              <span className="saved-link__count">3</span>
            </a>
            <a className="header-cta" href="/listings">
              Find a home
            </a>
            <button
              type="button"
              className="icon-button menu-button"
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen(true)}
            />
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className="mobile-menu"
        data-open={isMenuOpen}
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-menu__top">
          <span className="brand-name">
            Other<span>/</span>Acre
          </span>
          <button
            type="button"
            className="mobile-menu__close"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="Mobile navigation">
          {navigation.map((item, index) => (
            <a key={item.href} href={item.href}>
              {item.label}
              <span>{String(index + 1).padStart(2, "0")}</span>
            </a>
          ))}
          <a className="mobile-menu__studio" href="/admin">
            Admin dashboard
            <span>06</span>
          </a>
        </nav>

        <div className="mobile-menu__footer">
          <a href="/saved">Saved homes / 03</a>
          <a href="/listings">Find a home ↗</a>
        </div>
      </div>
    </>
  );
}

export default SiteHeader;
