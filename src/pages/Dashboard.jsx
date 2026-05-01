import { Bar, Doughnut } from "react-chartjs-2";
import "chart.js/auto";

function Dashboard({ users }) {
  const cityCount = {};
  users.forEach((u) => {
    const city = u.city;
    cityCount[city] = (cityCount[city] || 0) + 1;
  });

  const chartData = {
    labels: Object.keys(cityCount),
    datasets: [
      {
        label: "User per Kota",
        data: Object.values(cityCount),
        backgroundColor: "rgba(59, 130, 246, 0.6)",
        borderColor: "#3b82f6",
        borderWidth: 2,
        borderRadius: 8,
        hoverBackgroundColor: "rgba(59, 130, 246, 0.8)",
      },
    ],
  };

  const doughnutData = {
    labels: ["Active", "Suspended"],
    datasets: [
      {
        data: [
          users.filter(u => u.status === "Active").length,
          users.filter(u => u.status === "Suspended").length,
        ],
        backgroundColor: [
          "rgba(16, 185, 129, 0.6)",
          "rgba(239, 68, 68, 0.6)",
        ],
        borderColor: ["#10b981", "#ef4444"],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        grid: {
          color: "rgba(255, 255, 255, 0.05)",
        },
        ticks: {
          color: "#8888a0",
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: "#8888a0",
        },
      },
    },
  };

  return (
    <div className="container-fluid p-0">
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-bold">TOTAL USERS</span>
              <div className="p-2 bg-primary bg-opacity-10 rounded-3 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
              </div>
            </div>
            <h2 className="fw-bold m-0">{users.length}</h2>
            <p className="text-success small m-0 mt-2">
              <span className="fw-bold">Live Data</span> synced from users
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-bold">ACTIVE CITIES</span>
              <div className="p-2 bg-info bg-opacity-10 rounded-3 text-info">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
            </div>
            <h2 className="fw-bold m-0">{Object.keys(cityCount).length}</h2>
            <p className="text-muted small m-0 mt-2">
              Global distribution active
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="text-muted small fw-bold">SYSTEM STATUS</span>
              <div className="p-2 bg-success bg-opacity-10 rounded-3 text-success">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
            </div>
            <h2 className="fw-bold m-0">Online</h2>
            <p className="text-success small m-0 mt-2">
              All systems operational
            </p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold mb-4">User Distribution by City</h5>
            <div style={{ height: "300px" }}>
              {users.length > 0 ? (
                <Bar data={chartData} options={chartOptions} />
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted">No data available</div>
              )}
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="glass-card p-4 h-100 text-center">
            <h5 className="fw-bold mb-4 text-start">Account Status</h5>
            <div style={{ height: "220px" }}>
              {users.length > 0 ? (
                <Doughnut 
                  data={doughnutData} 
                  options={{ 
                    maintainAspectRatio: false,
                    plugins: { legend: { position: 'bottom', labels: { color: '#8888a0', padding: 20 } } }
                  }} 
                />
              ) : (
                <div className="d-flex align-items-center justify-content-center h-100 text-muted">No data available</div>
              )}
            </div>
            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 text-start">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted small">Active rate</span>
                <span className="text-white small fw-bold">
                  {users.length > 0 ? Math.round((users.filter(u => u.status === "Active").length / users.length) * 100) : 0}%
                </span>
              </div>
              <div className="progress bg-dark" style={{ height: "6px" }}>
                <div 
                  className="progress-bar bg-success" 
                  style={{ width: `${users.length > 0 ? (users.filter(u => u.status === "Active").length / users.length) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;