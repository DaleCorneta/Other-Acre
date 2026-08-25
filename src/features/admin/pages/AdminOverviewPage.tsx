import { useAdminContent } from "../hooks/useAdminContent";

const summaryIcons = ["▤", "◎", "◫", "✎"];

function AdminOverviewPage() {
  const content = useAdminContent();
  const maxPulse = Math.max(...content.pulse.values.map((item) => item.value));

  return (
    <main className="admin-main">
      <header className="admin-page-heading">
        <div><p>Overview <span>/</span> {content.workspace.dateLabel}</p><h1>Dashboard</h1><span>{content.workspace.description}</span></div>
        <div><a className="admin-button admin-button--secondary" href="/">View site ↗</a><a className="admin-button admin-button--primary" href="/admin/listings/new"><span aria-hidden="true">＋</span> Add listing</a></div>
      </header>
      <section className="admin-summary" aria-label="Dashboard summary">
        {content.summary.map((item, index) => <article key={item.label}><div><span className={`admin-summary__icon admin-summary__icon--${item.tone}`} aria-hidden="true">{summaryIcons[index]}</span><small>{item.change}</small></div><p>{item.label}</p><strong>{item.value}</strong></article>)}
      </section>
      <div className="admin-overview-grid">
        <section className="admin-card admin-performance" aria-labelledby="admin-performance-title">
          <header className="admin-card__header"><div><h2 id="admin-performance-title">Inquiry overview</h2><p>{content.pulse.description}</p></div><select aria-label="Inquiry overview period" defaultValue="7-days"><option value="7-days">Last 7 days</option><option value="30-days">Last 30 days</option></select></header>
          <div className="admin-performance__total"><strong>{content.pulse.total}</strong><span>qualified inquiries <em>↑ 12.5%</em></span></div>
          <div className="admin-performance__chart" aria-label="Daily qualified inquiries">{content.pulse.values.map((item) => <div key={item.label}><span style={{ height: `${Math.max(12, (item.value / maxPulse) * 100)}%` }} title={`${item.value} inquiries`} /><small>{item.label}</small></div>)}</div>
        </section>
        <section className="admin-card admin-viewings" aria-labelledby="admin-viewings-title">
          <header className="admin-card__header"><div><h2 id="admin-viewings-title">Upcoming viewings</h2><p>{content.viewings.date}</p></div><a href="/admin/viewings">View calendar</a></header>
          <div className="admin-viewings__list">{content.viewings.items.map((item, index) => <article key={`${item.time}-${item.property}`}><time>{item.time}</time><span className={`admin-viewings__marker admin-viewings__marker--${index}`} /><div><h3>{item.property}</h3><p>{item.client} · {item.type}</p></div><small>{item.advisor}</small></article>)}</div>
        </section>
      </div>
      <section className="admin-card admin-listings" aria-labelledby="admin-listings-title">
        <header className="admin-card__header"><div><h2 id="admin-listings-title">Recent listings</h2><p>Properties that need review or have recent activity.</p></div><div><a className="admin-button admin-button--secondary" href="/admin/listings">View all listings</a><a className="admin-button admin-button--primary" href="/admin/listings/new">＋ Add listing</a></div></header>
        <div className="admin-table-wrap"><table><thead><tr><th>Property</th><th>Status</th><th>Price</th><th>Views</th><th>Inquiries</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{content.listings.items.map((item) => <tr key={item.id}><td><a className="admin-property" href={`/listings/${item.id}`}><img src={item.imageUrl} alt="" referrerPolicy="no-referrer" /><span><strong>{item.title}</strong><small>{item.location}</small></span></a></td><td><span className="admin-status">{item.status}</span></td><td>{item.price}</td><td>{item.views}</td><td>{item.inquiries}</td><td><a className="admin-row-action" href={`/admin/listings/${item.id}/edit`} aria-label={`Edit ${item.title}`}>•••</a></td></tr>)}</tbody></table></div>
      </section>
      <div className="admin-lower-grid">
        <section className="admin-card admin-inquiries" aria-labelledby="admin-inquiries-title"><header className="admin-card__header"><div><h2 id="admin-inquiries-title">Recent inquiries</h2><p>Client conversations awaiting follow-up.</p></div><a href="/admin/inquiries">View all ↗</a></header><div>{content.inquiries.items.map((item) => <article key={item.id}><span>{item.initials}</span><div><h3>{item.name}</h3><p>{item.interest} · {item.property}</p></div><small>{item.received}</small><strong>{item.status}</strong><a href={`/admin/inquiries?selected=${item.id}`}>Open</a></article>)}</div></section>
        <section className="admin-card admin-regions" aria-labelledby="admin-regions-title"><header className="admin-card__header"><div><h2 id="admin-regions-title">Listings by region</h2><p>Current active inventory.</p></div></header><div>{content.regions.map((region) => <div key={region.label}><span><strong>{region.label}</strong><small>{region.listings}</small></span><div><i style={{ width: `${region.value}%` }} /></div><em>{region.value}%</em></div>)}</div></section>
        <section className="admin-card admin-activity" aria-labelledby="admin-activity-title"><header className="admin-card__header"><div><h2 id="admin-activity-title">Recent activity</h2><p>Changes across the workspace.</p></div></header><div>{content.activity.map((item) => <article key={`${item.action}-${item.time}`}><span aria-hidden="true">•</span><div><h3>{item.action}</h3><p>{item.detail}</p></div><time>{item.time}</time></article>)}</div></section>
      </div>
    </main>
  );
}

export default AdminOverviewPage;
