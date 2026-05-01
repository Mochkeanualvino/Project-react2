import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  const menuItems = [
    {
      path: "/",
      label: "Dashboard",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="7" height="7"></rect>
          <rect x="14" y="3" width="7" height="7"></rect>
          <rect x="14" y="14" width="7" height="7"></rect>
          <rect x="3" y="14" width="7" height="7"></rect>
        </svg>
      ),
    },
    {
      path: "/users",
      label: "Users",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
    },
  ];

  return (
    <div className="glass-card m-3 p-4 d-flex flex-column" style={{ width: "260px", height: "calc(100vh - 32px)", position: "sticky", top: "16px" }}>
      <div className="mb-5 px-2">
        <h3 className="accent-text fw-bold m-0">NexaUser</h3>
        <p className="text-muted small m-0">Admin Control Center</p>
      </div>

      <div className="flex-grow-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${location.pathname === item.path ? "active" : ""}`}
          >
            {item.icon}
            <span className="fw-medium">{item.label}</span>
          </Link>
        ))}
      </div>

      <div className="mt-auto pt-4 border-top border-secondary opacity-50">
        <div className="d-flex align-items-center gap-3 px-2">
          <div className="rounded-circle bg-primary" style={{ width: "32px", height: "32px" }}></div>
          <div>
            <p className="small fw-bold m-0 text-white">Administrator</p>
            <p className="small m-0 text-muted">admin@NexaUser.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;