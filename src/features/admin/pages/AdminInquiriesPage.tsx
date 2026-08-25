import { useSearchParams } from "react-router-dom";

import { useAdminContent } from "../hooks/useAdminContent";

function AdminInquiriesPage() {
  const content = useAdminContent();
  const [params] = useSearchParams();
  const selected = content.inquiries.items.find((item) => item.id === params.get("selected")) ?? content.inquiries.items[0];

  return (
    <main className="admin-main admin-subpage">
      <header className="admin-page-heading"><div><p>Workspace <span>/</span> Inquiries</p><h1>Inquiries</h1><span>Review, assign, and continue buyer, seller, and relocation conversations.</span></div><div><a className="admin-button admin-button--secondary" href="mailto:hello@otheracre.com">Open shared inbox ↗</a><a className="admin-button admin-button--primary" href={`mailto:hello@otheracre.com?subject=${encodeURIComponent("New Other Acre inquiry")}`}>＋ New conversation</a></div></header>
      <section className="admin-summary admin-summary--compact"><article><p>Open</p><strong>27</strong><small>8 need a reply</small></article><article><p>New today</p><strong>06</strong><small>Across 4 regions</small></article><article><p>Average response</p><strong>2.4h</strong><small>Within target</small></article><article><p>Viewings created</p><strong>09</strong><small>This week</small></article></section>
      <div className="admin-inquiry-workspace">
        <section className="admin-card admin-inquiry-list">
          <header className="admin-management__toolbar"><form action="/admin/inquiries" method="get"><span aria-hidden="true">⌕</span><input type="search" name="query" placeholder="Search clients or properties" /><button type="submit">Search</button></form><select aria-label="Filter inquiries" defaultValue="open"><option value="open">Open inquiries</option><option value="new">New</option><option value="assigned">Assigned</option><option value="scheduled">Scheduled</option></select></header>
          <div>{content.inquiries.items.map((item) => <a key={item.id} href={`/admin/inquiries?selected=${item.id}`} aria-current={selected.id === item.id ? "true" : undefined}><span>{item.initials}</span><div><strong>{item.name}</strong><p>{item.interest}</p><small>{item.property}</small></div><div><time>{item.received}</time><em>{item.status}</em></div></a>)}</div>
        </section>
        <section className="admin-card admin-inquiry-detail">
          <header><div><span>{selected.initials}</span><div><h2>{selected.name}</h2><p>{selected.interest} · {selected.property}</p></div></div><span className="admin-status">{selected.status}</span></header>
          <div className="admin-inquiry-detail__meta"><dl><div><dt>Email</dt><dd>{selected.name.toLowerCase().replaceAll(" ", ".")}@example.com</dd></div><div><dt>Phone</dt><dd>+1 212 555 01{selected.id.slice(-2)}</dd></div><div><dt>Preferred contact</dt><dd>Email, weekday mornings</dd></div><div><dt>Assigned advisor</dt><dd>Maya Serrano</dd></div></dl></div>
          <article><p>Client message</p><blockquote>“We are considering a move within the next three months and would like to understand the home, the neighborhood rhythm, and what a realistic next step looks like.”</blockquote><small>Received {selected.received} via the website living brief.</small></article>
          <div className="admin-inquiry-detail__timeline"><p>Activity</p><div><span /><p><strong>Inquiry received</strong><small>{selected.received}</small></p></div><div><span /><p><strong>Advisor assigned</strong><small>Maya Serrano · automatically routed</small></p></div></div>
          <footer><a className="admin-button admin-button--secondary" href="/admin/viewings">Schedule viewing</a><a className="admin-button admin-button--primary" href={`mailto:${selected.name.toLowerCase().replaceAll(" ", ".")}@example.com?subject=${encodeURIComponent(`Other Acre · ${selected.property}`)}`}>Reply by email</a></footer>
        </section>
      </div>
    </main>
  );
}

export default AdminInquiriesPage;
