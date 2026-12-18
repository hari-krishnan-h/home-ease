import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDemoTechnician, getDemoTechnicianRequests } from "../services/demoStore";
import { clearHomeEaseSession } from "../services/demoStore";
import { demoFetch as fetch } from "../services/demoApi";
import { backendEnabled } from "../services/auth";
import "./TechnicianDashboard.css";

function TechnicianDashboard() {
  const navigate = useNavigate();

  const currentTechnician = getDemoTechnician();
  const [jobs,setJobs]=useState(()=>getDemoTechnicianRequests());
  useEffect(()=>{if(!backendEnabled)return;const id=currentTechnician.technicianId||currentTechnician.id;const category=encodeURIComponent(currentTechnician.serviceCategory||currentTechnician.category||"");Promise.all([fetch(`http://localhost:8080/api/technicians/requests?serviceCategory=${category}`),fetch(`http://localhost:8080/api/technicians/${id}/jobs`)]).then(async([open,assigned])=>{if(!open.ok||!assigned.ok)throw new Error("Unable to load jobs");const rows=[...await open.json(),...await assigned.json()];setJobs([...new Map(rows.map(row=>[row.requestId,row])).values()]);}).catch(()=>setJobs([]));},[]);
  const technician = {
    name: currentTechnician.name,
    category: `${currentTechnician.category || "Home Service"} Technician`,
    rating: currentTechnician.rating || 0,
  };

  const technicianJobs = jobs;
  const stats = [
    { label: "Pending Requests", value: technicianJobs.filter((job) => job.status === "PENDING").length, icon: "📋" },
    { label: "Active Service", value: technicianJobs.filter((job) => ["ACCEPTED", "IN_PROGRESS"].includes(job.status)).length, icon: "🔧" },
    { label: "Completed Jobs", value: technicianJobs.filter((job) => job.status === "COMPLETED").length, icon: "✓" },
    { label: "Rating", value: technician.rating.toFixed(1), icon: "★" },
  ];

  const requests = technicianJobs.filter((job) => job.status === "PENDING").slice(0, 3).map((job) => ({
    id: job.requestId, category: job.serviceCategory, description: job.description,
    location: job.address, date: job.preferredDate, time: job.preferredTime, status: job.status,
  }));

  return (
    <div className="technician-dashboard-page">
      <div className="technician-dashboard-container">
        <header className="technician-dashboard-header">
          <div>
            <span className="technician-dashboard-brand">HomeEase</span>
            <h1>Technician Dashboard</h1>
            <p>Manage your service requests and jobs.</p>
          </div>

          <button
            className="technician-dashboard-logout"
            onClick={() => { clearHomeEaseSession(); navigate("/technician/login"); }}
          >
            Logout
          </button>
        </header>

        <section className="technician-welcome-card">
          <div>
            <span>WELCOME BACK</span>
            <h2>Hello, {technician.name} 👋</h2>
            <p>{technician.category}</p>
          </div>

          <div className="technician-avatar">{technician.name.charAt(0)}</div>
        </section>

        <section className="technician-stats-grid">
          {stats.map((stat) => (
            <div className="technician-stat-card" key={stat.label}>
              <div className="technician-stat-icon">{stat.icon}</div>

              <div>
                <span>{stat.label}</span>
                <strong>{stat.value}</strong>
              </div>
            </div>
          ))}
        </section>

        <section className="technician-dashboard-section">
          <div className="technician-section-heading">
            <div>
              <span>SERVICE REQUESTS</span>
              <h2>Pending Requests</h2>
            </div>

            <span className="request-count">{requests.length} Requests</span>
          </div>

          <div className="technician-request-list">
            {requests.map((request) => (
              <div className="technician-request-card" key={request.id}>
                <div className="technician-request-header">
                  <div>
                    <span>REQUEST #{request.id}</span>
                    <h3>{request.category}</h3>
                  </div>

                  <span className="request-status">{request.status}</span>
                </div>

                <p className="technician-request-description">
                  {request.description}
                </p>

                <div className="technician-request-details">
                  <div>
                    <span>📍 Location</span>
                    <strong>{request.location}</strong>
                  </div>

                  <div>
                    <span>📅 Date</span>
                    <strong>{request.date}</strong>
                  </div>

                  <div>
                    <span>⏰ Time</span>
                    <strong>{request.time}</strong>
                  </div>
                </div>

                <button
                  className="technician-view-request"
                  onClick={() => navigate(`/technician/jobs?requestId=${request.id}`)}
                >
                  View Request →
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="technician-dashboard-menu">
          <button onClick={() => navigate("/technician/jobs")}>
            <span>🔧</span>
            <div>
              <h3>My Jobs</h3>
              <p>View active and completed jobs.</p>
            </div>
            →
          </button>
          <button onClick={() => navigate("/technician/reviews")}>
            <span>★</span>
            <div>
              <h3>Customer Reviews</h3>
              <p>View customer feedback and ratings.</p>
            </div>
            →
          </button>

          <button onClick={() => navigate("/technician/notifications")}>
            <span>🔔</span>
            <div>
              <h3>Notifications</h3>
              <p>View service updates and alerts.</p>
            </div>
            →
          </button>

          <button onClick={() => navigate("/technician/profile")}>
            <span>👤</span>
            <div>
              <h3>My Profile</h3>
              <p>Manage your technician information.</p>
            </div>
            →
          </button>
          <button onClick={() => navigate("/technician/earnings")}>
            <span>₹</span>
            <div>
              <h3>My Earnings</h3>
              <p>Review completed jobs and payouts.</p>
            </div>
            →
          </button>
        </section>

        <footer className="technician-dashboard-footer">
          <span>●</span>
          HomeEase Technician Portal
        </footer>
      </div>
    </div>
  );
}

export default TechnicianDashboard;
