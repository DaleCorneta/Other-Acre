import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import { useAdminContent } from "../hooks/useAdminContent";

function AdminListingsPage() {
  const content = useAdminContent();
  const [params] = useSearchParams();
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const query = params.get("query")?.toLowerCase() ?? "";
  const items = useMemo(() => {
    const filtered = content.inventory.filter((item) => (!query || `${item.title} ${item.city} ${item.state}`.toLowerCase().includes(query)) && (status === "all" || item.status.toLowerCase().includes(status)));
    if (sort === "price-high") return [...filtered].sort((a, b) => b.priceValue - a.priceValue);
    if (sort === "price-low") return [...filtered].sort((a, b) => a.priceValue - b.priceValue);
    return filtered;
  }, [content.inventory, query, sort, status]);

  return (
    <main className="admin-main admin-subpage">
      <header className="admin-page-heading"><div><p>Workspace <span>/</span> Listings</p><h1>Listings</h1><span>Manage property records, publication status, pricing, and public presentation.</span></div><div><a className="admin-button admin-button--secondary" href="/listings">Public listings ↗</a><a className="admin-button admin-button--primary" href="/admin/listings/new">＋ Add listing</a></div></header>
      <section className="admin-summary admin-summary--compact" aria-label="Listing summary">
        <article><p>Published</p><strong>142</strong><small>Across 18 places</small></article><article><p>Drafts</p><strong>12</strong><small>4 ready for review</small></article><article><p>Under offer</p><strong>08</strong><small>3 updated today</small></article><article><p>Archived</p><strong>31</strong><small>Past 12 months</small></article>
      </section>
      <section className="admin-card admin-management">
        <header className="admin-management__toolbar">
          <form action="/admin/listings" method="get"><span aria-hidden="true">⌕</span><input type="search" name="query" defaultValue={params.get("query") ?? ""} placeholder="Search by property or location" /><button type="submit">Search</button></form>
          <div><label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="all">All statuses</option><option value="new">New</option><option value="review">In review</option><option value="offer">Under offer</option></select></label><label><span>Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="newest">Recently updated</option><option value="price-high">Price: high to low</option><option value="price-low">Price: low to high</option></select></label></div>
        </header>
        <div className="admin-table-wrap"><table className="admin-management-table"><thead><tr><th><input type="checkbox" aria-label="Select all listings" /></th><th>Property</th><th>Status</th><th>Price</th><th>Details</th><th>Collection</th><th>Updated</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>{items.map((item, index) => <tr key={item.id}><td><input type="checkbox" aria-label={`Select ${item.title}`} /></td><td><a className="admin-property" href={`/listings/${item.id}`}><img src={item.imageUrl} alt="" referrerPolicy="no-referrer" /><span><strong>{item.title}</strong><small>{item.neighborhood} · {item.city}, {item.state}</small></span></a></td><td><span className="admin-status">{item.status}</span></td><td>{item.price}</td><td>{item.beds} bd · {item.baths} ba · {item.squareFeet} ft²</td><td>{item.collection[0] ?? "Editorial"}</td><td>{index === 0 ? "12 min ago" : `${index + 1} days ago`}</td><td><div className="admin-table-actions"><a href={`/listings/${item.id}`} aria-label={`View ${item.title}`}>↗</a><a href={`/admin/listings/${item.id}/edit`} aria-label={`Edit ${item.title}`}>Edit</a></div></td></tr>)}</tbody></table></div>
        <footer className="admin-management__footer"><span>Showing {items.length} of 142 listings</span><nav aria-label="Listing pages"><a href="/admin/listings?page=1" aria-current="page">1</a><a href="/admin/listings?page=2">2</a><a href="/admin/listings?page=3">3</a><a href="/admin/listings?page=2">Next →</a></nav></footer>
      </section>
    </main>
  );
}

export default AdminListingsPage;
