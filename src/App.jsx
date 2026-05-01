import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

function App() {
  const [users, setUsers] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  useEffect(() => {
    if (users.length === 0) {
      fetch("https://jsonplaceholder.typicode.com/users")
        .then((res) => res.json())
        .then((data) => {
          const formattedData = data.map(u => ({
            id: u.id,
            name: u.name,
            email: u.email,
            city: u.address.city,
            status: "Active"
          }));
          setUsers(formattedData);
        });
    }
  }, []);

  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "success" }), 3000);
  };

  return (
    <BrowserRouter>
      <div className="d-flex" style={{ backgroundColor: "var(--color-bg)", minHeight: "100vh", transition: "all 0.3s ease" }}>
        <Sidebar />
        <div className="d-flex flex-column flex-grow-1" style={{ overflow: "hidden" }}>
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main className="p-4 flex-grow-1" style={{ overflowY: "auto" }}>
            <Routes>
              <Route path="/" element={<Dashboard users={users} />} />
              <Route path="/users" element={<Users users={users} setUsers={setUsers} showToast={showToast} />} />
            </Routes>
          </main>
        </div>

        {/* Custom Toast Notification */}
        {toast.show && (
          <div 
            className={`glass-card position-fixed bottom-0 end-0 m-4 p-3 border-start border-4 border-${toast.type === "success" ? "success" : "danger"}`}
            style={{ zIndex: 9999, minWidth: "300px", animation: "slideIn 0.3s ease-out" }}
          >
            <div className="d-flex align-items-center gap-3">
              <div className={`p-2 bg-${toast.type === "success" ? "success" : "danger"} bg-opacity-10 rounded-circle text-${toast.type === "success" ? "success" : "danger"}`}>
                {toast.type === "success" ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>
                )}
              </div>
              <div>
                <p className="m-0 fw-bold small text-white">System Notification</p>
                <p className="m-0 small text-muted">{toast.message}</p>
              </div>
            </div>
          </div>
        )}

        <style>
          {`
            @keyframes slideIn {
              from { transform: translateX(100%); opacity: 0; }
              to { transform: translateX(0); opacity: 1; }
            }
          `}
        </style>
      </div>
    </BrowserRouter>
  );
}

export default App;