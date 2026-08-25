import SiteHeader from "../../../components/layout/SiteHeader";

function NotFoundPage() {
  return (
    <div className="site-shell not-found-page">
      <SiteHeader />
      <main id="main-content" className="not-found-page__main">
        <div><p className="eyebrow">404 / Outside the field</p><h1>This address isn’t in our current edit.</h1><p>The page may have moved, or the link may be incomplete. Continue from the residence index or return to the homepage.</p><div><a href="/listings">Browse residences →</a><a href="/">Return home</a></div></div>
        <span aria-hidden="true">404<small>Other / Acre</small></span>
      </main>
    </div>
  );
}

export default NotFoundPage;
