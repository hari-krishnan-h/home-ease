import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import "./ServiceHistory.css";

function ServiceHistory() {
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [statusFilter, setStatusFilter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const customerId = customer.customerId || customer.id;

  useEffect(() => {
    fetchServiceHistory();
  }, []);

  const fetchServiceHistory = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(`http://localhost:8080/api/service-requests/customer/${customerId}`);
      if (!response.ok) throw new Error("Failed to load service history.");
      setServices(await response.json());
    } catch (loadError) {
      setError(loadError.message || "Unable to load service history.");
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter((service) => {
    const statusMatches =
      statusFilter === "ALL" || service.status === statusFilter;

    const categoryMatches =
      categoryFilter === "ALL" || service.serviceCategory === categoryFilter;

    return statusMatches && categoryMatches;
  });

  const categories = [
    ...new Set(
      services.map((service) => service.serviceCategory).filter(Boolean),
    ),
  ];

  const getStatusClass = (status) => {
    switch (status) {
      case "COMPLETED":
        return "history-status completed";

      case "ACCEPTED":
        return "history-status accepted";

      case "IN_PROGRESS":
        return "history-status progress";

      case "PENDING":
        return "history-status pending";

      case "REJECTED":
        return "history-status rejected";

      default:
        return "history-status";
    }
  };

  if (loading) {
    return (
      <div className="service-history-page">
        <div className="history-loading">
          <div className="history-loader"></div>
          <p>Loading service history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="service-history-page">
        <div className="history-loading">
          <div className="history-error-icon">⚠️</div>

          <h2>Unable to load history</h2>

          <p>{error}</p>

          <button className="history-back-button" onClick={fetchServiceHistory}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="service-history-page">
      <div className="service-history-container">
        <button className="history-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="history-header">
          <span>HomeEase</span>

          <h1>Service History</h1>

          <p>View your previous and current home service requests.</p>
        </div>

        {/* Filters */}

        <div className="history-filters">
          <div className="filter-group">
            <label>Status</label>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="COMPLETED">Completed</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Category</label>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="ALL">All Categories</option>

              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Result Count */}

        <div className="history-result-count">
          Showing {filteredServices.length} service
          {filteredServices.length !== 1 ? "s" : ""}
        </div>

        {/* Service List */}

        <div className="history-list">
          {filteredServices.length === 0 ? (
            <div className="empty-history">
              <div className="empty-history-icon">🏠</div>

              <h2>No services found</h2>

              <p>No service requests match the selected filters.</p>
            </div>
          ) : (
            filteredServices.map((service) => (
              <div className="history-card" key={service.requestId}>
                <div className="history-card-header">
                  <div>
                    <span className="history-label">Service Request</span>

                    <h3>#{service.requestId}</h3>
                  </div>

                  <span className={getStatusClass(service.status)}>
                    {service.status}
                  </span>
                </div>

                <div className="history-card-body">
                  <div>
                    <span>Category</span>

                    <strong>{service.serviceCategory}</strong>
                  </div>

                  <div>
                    <span>Preferred Date</span>

                    <strong>{service.preferredDate || "Not specified"}</strong>
                  </div>

                  <div>
                    <span>Preferred Time</span>

                    <strong>{service.preferredTime || "Not specified"}</strong>
                  </div>

                  <div>
                    <span>Address</span>

                    <strong>{service.address || "Not specified"}</strong>
                  </div>
                </div>

                <div className="history-description">
                  <span>Description</span>

                  <p>{service.description || "No description provided."}</p>
                </div>

                <button
                  className="history-details-button"
                  onClick={() =>
                    navigate(`/customer/status?requestId=${service.requestId}`)
                  }
                >
                  View Service Details →
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default ServiceHistory;
