import { demoFetch as fetch } from "../services/demoApi";
import { backendEnabled } from "../services/auth";
import { getHomeEaseSession } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const navigate = useNavigate();
  const [technicians, setTechnicians] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (backendEnabled && getHomeEaseSession()?.role !== "ADMIN") { navigate("/admin/login"); return; }
    fetchPendingTechnicians();
    fetchDashboardStats();
  }, [navigate]);

  const fetchPendingTechnicians = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:8080/api/admins/technicians/pending",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch technicians");
      }

      const data = await response.json();

      setTechnicians(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load pending technicians.");
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardStats = async () => {
    try {
      setStatsLoading(true);

      const response = await fetch(
        "http://localhost:8080/api/admin/dashboard/stats",
      );

      if (!response.ok) {
        throw new Error("Failed to fetch dashboard statistics");
      }

      const data = await response.json();

      setStats(data);
    } catch (error) {
      console.error(error);
      setError("Unable to load dashboard statistics.");
    } finally {
      setStatsLoading(false);
    }
  };

  const updateVerification = async (technicianId, verified) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/admins/technicians/${technicianId}/verification?verified=${verified}`,
        {
          method: "PUT",
        },
      );

      if (!response.ok) {
        throw new Error("Failed to update verification");
      }

      setTechnicians((currentTechnicians) =>
        currentTechnicians.filter(
          (technician) => technician.technicianId !== technicianId,
        ),
      );

      // Refresh dashboard statistics after verification
      fetchDashboardStats();
    } catch (error) {
      console.error(error);
      setError("Unable to update technician verification.");
    }
  };

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <div className="admin-loading">
          <div className="admin-loader"></div>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="admin-dashboard-container">
        {/* =========================
            HEADER
        ========================= */}

        <div className="admin-header">
          <div>
            <span>HomeEase</span>

            <h1>Admin Dashboard</h1>

            <p>Monitor the platform and verify technicians.</p>
          </div>

          <div className="pending-count">
            <strong>{technicians.length}</strong>
            <span>Pending</span>
          </div>
          <button className="admin-categories-link" onClick={() => navigate("/admin/categories")}>Manage categories ↗</button>
          <button className="admin-categories-link" onClick={() => navigate("/admin/dsa")}>DSA Lab ↗</button>
        </div>

        {/* =========================
            ERROR
        ========================= */}

        {error && <div className="admin-error">{error}</div>}

        {/* =========================
            PLATFORM STATISTICS
        ========================= */}

        {statsLoading ? (
          <div className="stats-loading">
            <p>Loading platform statistics...</p>
          </div>
        ) : stats ? (
          <div className="admin-stats-grid">
            {/* Customers */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">C</div>

              <div>
                <span>Total Customers</span>
                <strong>{stats.totalCustomers}</strong>
              </div>
            </div>

            {/* Technicians */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">T</div>

              <div>
                <span>Total Technicians</span>
                <strong>{stats.totalTechnicians}</strong>
              </div>
            </div>

            {/* Service Requests */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">S</div>

              <div>
                <span>Total Requests</span>
                <strong>{stats.totalServiceRequests}</strong>
              </div>
            </div>

            {/* Completed */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">✓</div>

              <div>
                <span>Completed Services</span>
                <strong>{stats.completedServices}</strong>
              </div>
            </div>

            {/* Pending Technicians */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">P</div>

              <div>
                <span>Pending Technicians</span>
                <strong>{stats.pendingTechnicians}</strong>
              </div>
            </div>

            {/* Active Requests */}

            <div className="admin-stat-card">
              <div className="admin-stat-icon">A</div>

              <div>
                <span>Active Requests</span>
                <strong>{stats.activeServiceRequests}</strong>
              </div>
            </div>
          </div>
        ) : null}

        {/* =========================
            TECHNICIAN VERIFICATION
        ========================= */}

        <div className="technician-section">
          <div className="section-title">
            <h2>Technician Verification</h2>

            <span>{technicians.length} pending</span>
          </div>

          {technicians.length === 0 ? (
            <div className="empty-technicians">
              <div className="empty-admin-icon">✓</div>

              <h2>All caught up!</h2>

              <p>There are no technicians waiting for verification.</p>
            </div>
          ) : (
            <div className="technician-list">
              {technicians.map((technician) => (
                <div className="technician-card" key={technician.technicianId}>
                  <div className="technician-card-header">
                    <div className="technician-avatar">
                      {technician.name?.charAt(0)?.toUpperCase() || "T"}
                    </div>

                    <div>
                      <h3>{technician.name}</h3>

                      <span>Technician #{technician.technicianId}</span>
                    </div>
                  </div>

                  <div className="technician-details">
                    <div>
                      <span>Email</span>

                      <strong>{technician.email}</strong>
                    </div>

                    <div>
                      <span>Phone</span>

                      <strong>{technician.phone}</strong>
                    </div>

                    <div>
                      <span>Service Category</span>

                      <strong>{technician.serviceCategory}</strong>
                    </div>

                    <div>
                      <span>Address</span>

                      <strong>{technician.address || "Not provided"}</strong>
                    </div>
                  </div>

                  <div className="technician-actions">
                    <button
                      className="reject-button"
                      onClick={() =>
                        updateVerification(technician.technicianId, false)
                      }
                    >
                      Reject
                    </button>

                    <button
                      className="approve-button"
                      onClick={() =>
                        updateVerification(technician.technicianId, true)
                      }
                    >
                      Approve
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

