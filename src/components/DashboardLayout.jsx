import  { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Home, Users, Menu, X, LogOut } from 'lucide-react';

export default function DashboardLayout({ mediaBg }) {
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'Authorized User';

  const routeMap = [
    { name: 'Home', path: '/dashboard/home', icon: <Home size={18} /> },
    { name: 'Employees', path: '/dashboard/employees', icon: <Users size={18} /> },
  ];

  const clearSession = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      {mediaBg && (
        <div className="shared-media-layer">
          <img src={mediaBg} alt="Application Core Framework" />
        </div>
      )}

      <header className="master-header">
        <div className="header-left">
          <button className="menu-toggle-btn" onClick={() => setMobileSidebar(!mobileSidebar)}>
            {mobileSidebar ? <X size={22} /> : <Menu size={22} />}
          </button>
          <div className="company-logo-badge">KNK</div>
          <span className="company-name">KNK Business Enterprises</span>
        </div>

        <div className="header-right">
          <div className="user-profile-tag">
            <User size={14} style={{ color: '#38bdf8' }} />
            <span>{username}</span>
          </div>
          <button onClick={clearSession} className="logout-btn" title="Sign Out">
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <div className="dashboard-body">
        <aside className={mobileSidebar ? "dashboard-sidebar mobile-open" : "dashboard-sidebar"}>
          <nav className="sidebar-nav">
            {routeMap.map((route) => {
              const matchesActive = location.pathname === route.path;
              return (
                <Link
                  key={route.name}
                  to={route.path}
                  onClick={() => setMobileSidebar(false)}
                  className={matchesActive ? "nav-item-link active" : "nav-item-link"}
                >
                  {route.icon}
                  <span>{route.name}</span>
                </Link>
              );
            })}
          </nav>
        </aside>

        <main className="main-content-window">
          <Outlet />
        </main>
      </div>
    </div>
  );
}