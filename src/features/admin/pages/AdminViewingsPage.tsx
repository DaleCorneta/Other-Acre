import { useSearchParams } from "react-router-dom";

import { useAdminContent } from "../hooks/useAdminContent";

const days = ["Mon 24", "Tue 25", "Wed 26", "Thu 27", "Fri 28"];
const hours = ["09:00", "11:00", "13:00", "15:00", "17:00"];

function AdminViewingsPage() {
  const content = useAdminContent();
  const [params] = useSearchParams();
  return (
    <main className="admin-main admin-subpage">
      <header className="admin-page-heading"><div><p>Workspace <span>/</span> Viewings</p><h1>Viewings</h1><span>Coordinate in-person visits, remote walk-throughs, clients, and advisor coverage.</span></div><div><a className="admin-button admin-button--secondary" href="/admin/viewings?view=list">List view</a><a className="admin-button admin-button--primary" href="/admin/viewings?new=1">＋ Schedule viewing</a></div></header>
      {params.has("new") && <form className="admin-card admin-viewing-form" action="/admin/viewings" method="get"><input type="hidden" name="scheduled" value="1" /><header className="admin-card__header"><div><h2>Schedule a viewing</h2><p>Create an in-person visit or remote walk-through.</p></div><a href="/admin/viewings">Close ×</a></header><div className="admin-form-grid"><label className="admin-field"><span>Residence</span><select name="property" defaultValue=""><option value="" disabled>Select a residence</option>{content.inventory.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label><label className="admin-field"><span>Client</span><select name="client" defaultValue=""><option value="" disabled>Select a client</option>{content.inquiries.items.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label><label className="admin-field"><span>Date</span><input type="date" name="date" defaultValue="2026-08-27" required /></label><label className="admin-field"><span>Time</span><input type="time" name="time" defaultValue="10:30" required /></label><label className="admin-field"><span>Advisor</span><select name="advisor"><option>Maya Serrano</option><option>Daniel Kim</option><option>Amara Brooks</option><option>Luca Bennett</option></select></label><label className="admin-field"><span>Format</span><select name="format"><option>In-person viewing</option><option>Remote walk-through</option><option>Second viewing</option></select></label></div><footer><a className="admin-button admin-button--secondary" href="/admin/viewings">Cancel</a><button className="admin-button admin-button--primary" type="submit">Schedule viewing</button></footer></form>}
      <section className="admin-card admin-calendar">
        <header className="admin-card__header"><div><h2>August 24–28, 2026</h2><p>9 scheduled viewings · America / Eastern</p></div><div><a className="admin-button admin-button--secondary" href="/admin/viewings?week=previous">←</a><a className="admin-button admin-button--secondary" href="/admin/viewings">Today</a><a className="admin-button admin-button--secondary" href="/admin/viewings?week=next">→</a></div></header>
        <div className="admin-calendar__grid"><div className="admin-calendar__corner" />{days.map((day) => <strong key={day}>{day}</strong>)}{hours.flatMap((hour, hourIndex) => [<time key={`time-${hour}`}>{hour}</time>, ...days.map((day, dayIndex) => { const appointment = content.viewings.items[(hourIndex + dayIndex) % 6 === 1 ? (hourIndex + dayIndex) % content.viewings.items.length : -1]; return <div key={`${day}-${hour}`} className="admin-calendar__cell">{appointment && <a href={`/admin/inquiries?selected=${content.inquiries.items[(hourIndex + dayIndex) % content.inquiries.items.length].id}`}><span>{appointment.time}</span><strong>{appointment.property}</strong><small>{appointment.client}</small></a>}</div>; })])}</div>
      </section>
      <div className="admin-lower-grid admin-lower-grid--viewings">
        <section className="admin-card admin-viewing-agenda"><header className="admin-card__header"><div><h2>Today’s agenda</h2><p>{content.viewings.date}</p></div></header><div>{content.viewings.items.map((item, index) => <article key={item.time}><time>{item.time}</time><span className={`admin-viewings__marker admin-viewings__marker--${index}`} /><div><h3>{item.property}</h3><p>{item.client} · {item.type}</p><small>{item.advisor}</small></div><a href="/admin/viewings?new=1">Edit →</a></article>)}</div></section>
        <section className="admin-card admin-availability"><header className="admin-card__header"><div><h2>Advisor coverage</h2><p>Availability for the current week.</p></div></header><div>{["Maya Serrano", "Daniel Kim", "Amara Brooks", "Luca Bennett"].map((name, index) => <article key={name}><span>{name.split(" ").map((part) => part[0]).join("")}</span><div><strong>{name}</strong><small>{index < 2 ? "Available today" : "Next opening Thursday"}</small></div><em>{index < 2 ? "Online" : "Field"}</em></article>)}</div></section>
      </div>
    </main>
  );
}

export default AdminViewingsPage;
