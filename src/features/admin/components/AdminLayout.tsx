import { Outlet, useLoaderData, useLocation } from "react-router-dom";

import ThemeToggle from "../../../components/ui/ThemeToggle";
import type { AdminWorkspaceContent } from "../types";

const navIcons = ["⌂", "▤", "◎", "◫", "✎", "⚙"];

function AdminLayout() {
  const content = useLoaderData() as AdminWorkspaceContent;
  const location = useLocation();

  return (
    <div className="admin-page" id="workspace">
      <aside className="admin-sidebar">
        <a className="admin-brand" href="/" aria-label="Return to the Other Acre website"><span>OA</span><div><strong>Other / Acre</strong><small>Admin workspace</small></div></a>
        <nav className="admin-nav" aria-label="Admin navigation">
          <p>Workspace</p>
          {content.workspace.navigation.map((item, index) => {
            const active = item.href === "/admin" ? location.pathname === "/admin" : location.pathname.startsWith(item.href);
            return <a key={item.label} href={item.href} aria-current={active ? "page" : undefined}><span aria-hidden="true">{navIcons[index]}</span><strong>{item.label}</strong>{item.count !== undefined && <small>{item.count}</small>}</a>;
          })}
        </nav>
        <div className="admin-sidebar__footer">
          <a href="/">↗ <span>View public website</span></a>
          <div><span>{content.workspace.profile.initials}</span><p><strong>{content.workspace.profile.name}</strong><small>{content.workspace.profile.role}</small></p><a href="/admin/settings" aria-label="Account settings">•••</a></div>
        </div>
      </aside>
      <div className="admin-shell">
        <header className="admin-topbar">
          <form action="/admin/listings" method="get" role="search"><span aria-hidden="true">⌕</span><input type="search" name="query" placeholder="Search listings, clients, or places..." aria-label="Search admin workspace" /><kbd>⌘ K</kbd></form>
          <div className="admin-topbar__actions"><a href="/admin/inquiries" aria-label="Open notifications"><span aria-hidden="true">♢</span><small>3</small></a><ThemeToggle /><span className="admin-topbar__avatar">{content.workspace.profile.initials}</span></div>
        </header>
        <Outlet context={content} />
      </div>
    </div>
  );
}

export default AdminLayout;
