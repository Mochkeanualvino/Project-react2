import { useLocation, Link } from "react-router-dom";
import { useState, useEffect } from "react";

function Navbar({ theme, toggleTheme }) {
  const location = useLocation();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getPageInfo = () => {
    switch (location.pathname) {
      case "/users":
        return { title: "User Management", breadcrumb: "Users" };
      default:
        return { title: "Dashboard Overview", breadcrumb: "Dashboard" };
    }
  };

  const { title, breadcrumb } = getPageInfo();

  return (
    <nav className="glass-card mx-3 mt-3 px-4 py-3 d-flex align-items-center justify-content-between" style={{ position: "sticky", top: "16px", zIndex: 1000 }}>
      <div className="d-flex align-items-center gap-3">
        <div className="d-lg-none">
          <button className="btn btn-link text-white p-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
        
        <div className="d-flex flex-column">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb m-0" style={{ fontSize: "11px" }}>
              <li className="breadcrumb-item">
                <Link to="/" className="text-muted text-decoration-none hover-white">NexaUser</Link>
              </li>
              <li className="breadcrumb-item active text-muted opacity-75" aria-current="page">
                {breadcrumb}
              </li>
            </ol>
          </nav>
          <h5 className="m-0 fw-bold accent-text">{title}</h5>
        </div>
      </div>

      <div className="d-flex align-items-center gap-4">
        {/* Theme Toggle Button */}
        <button 
          className="btn btn-link p-2 rounded-circle border border-secondary border-opacity-10 d-flex align-items-center justify-content-center"
          style={{ width: "40px", height: "40px", background: "rgba(128,128,128,0.05)", color: "var(--color-text)" }}
          onClick={toggleTheme}
          title={theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
        >
          {theme === "light" ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
          )}
        </button>

        <div className="d-none d-md-flex align-items-center gap-3 bg-dark bg-opacity-10 rounded-pill px-3 py-2 border border-secondary border-opacity-10">
          <div className="d-flex align-items-center gap-2 px-1">
            <div className="bg-success rounded-circle" style={{ width: "8px", height: "8px", boxShadow: "0 0 8px #10b981" }}></div>
            <span className="text-muted small fw-bold" style={{ fontSize: "11px" }}>SYSTEM ONLINE</span>
          </div>
          <div className="vr opacity-25" style={{ height: "16px" }}></div>
          <div className="text-muted small fw-medium" style={{ fontSize: "13px", minWidth: "80px", textAlign: "center" }}>
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </div>
        </div>
        
        <button className="btn-premium py-2 px-4 d-none d-sm-block">
          Create Report
        </button>
      </div>
    </nav>
  );
}

export default Navbar;