import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAV_ITEMS } from '../utils/constants';
import Toast from '../components/Toast';
import { useApp } from '../hooks/useApp';

function Navigation({ mobile, onNavigate }) {
  const location = useLocation();

  return (
    <aside className={`sidebar ${mobile ? 'mobile open' : ''}`}>
      <div className="brand-block">
        <div className="brand-mark">
          <span className="material-symbols-outlined">account_balance</span>
        </div>
        <div>
          <h1>Ration System</h1>
          <p>Department of Food</p>
        </div>
      </div>

      <nav className="nav-list">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={onNavigate}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="danger-banner" type="button">
          <span className="material-symbols-outlined">warning</span>
          Emergency Alert
        </button>
        <div className="sidebar-meta">
          <span>Shop Context</span>
          <strong>{location.pathname.replace('/', '') || 'dashboard'}</strong>
        </div>
      </div>
    </aside>
  );
}

export default function AppShell({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { loading, notification, clearNotification } = useApp();

  return (
    <div className="app-shell">
      <Navigation />
      {mobileOpen ? (
        <div className="mobile-overlay" role="presentation" onClick={() => setMobileOpen(false)}>
          <Navigation mobile onNavigate={() => setMobileOpen(false)} />
        </div>
      ) : null}

      <div className="app-body">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-only" type="button" onClick={() => setMobileOpen(true)}>
              <span className="material-symbols-outlined">menu</span>
            </button>
            <div>
              <p className="brand-title">IndiaRation</p>
              <p className="brand-subtitle">Fair Price Shop #402</p>
            </div>
          </div>

          <div className="topbar-right">
            <button className="icon-button" type="button">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="icon-button" type="button">
              <span className="material-symbols-outlined">settings</span>
            </button>
            <div className="profile-pill">
              <div>
                <strong>Operator Profile</strong>
                <span>{loading ? 'Syncing data...' : 'System live'}</span>
              </div>
              <div className="profile-avatar">FP</div>
            </div>
          </div>
        </header>

        <main className="content-area">{children}</main>
      </div>

      <Toast notification={notification} onClose={clearNotification} />
    </div>
  );
}
