import { useNavigate } from "react-router-dom";
import "./TechnicianEarnings.css";

function TechnicianEarnings() {
  const navigate = useNavigate();

  const earnings = {
    total: 48250,
    thisMonth: 12500,
    pending: 3200,
    completedJobs: 24,
  };

  const recentEarnings = [
    {
      id: 1,
      service: "Plumbing",
      customer: "Hari Customer",
      date: "22 Aug 2026",
      amount: 1800,
      status: "PAID",
    },
    {
      id: 2,
      service: "Pipe Repair",
      customer: "Rahul Kumar",
      date: "26 Aug 2026",
      amount: 2200,
      status: "PAID",
    },
    {
      id: 3,
      service: "Plumbing",
      customer: "Priya S",
      date: "28 Aug 2026",
      amount: 1500,
      status: "PENDING",
    },
    {
      id: 4,
      service: "Water Connection Repair",
      customer: "Karthik R",
      date: "30 Aug 2026",
      amount: 2500,
      status: "PAID",
    },
  ];

  return (
    <div className="technician-earnings-page">
      <div className="technician-earnings-container">
        <button className="earnings-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* Header */}

        <header className="earnings-header">
          <div>
            <span>HomeEase</span>
            <h1>My Earnings</h1>
            <p>View your service earnings and payment history.</p>
          </div>
        </header>

        {/* Summary */}

        <section className="earnings-summary-grid">
          <div className="earnings-summary-card primary">
            <span>Total Earnings</span>
            <h2>₹{earnings.total.toLocaleString("en-IN")}</h2>
            <p>Overall earnings</p>
          </div>

          <div className="earnings-summary-card">
            <span>This Month</span>
            <h2>₹{earnings.thisMonth.toLocaleString("en-IN")}</h2>
            <p>Current month earnings</p>
          </div>

          <div className="earnings-summary-card">
            <span>Pending Payment</span>
            <h2>₹{earnings.pending.toLocaleString("en-IN")}</h2>
            <p>Awaiting payment</p>
          </div>

          <div className="earnings-summary-card">
            <span>Completed Jobs</span>
            <h2>{earnings.completedJobs}</h2>
            <p>Successfully completed</p>
          </div>
        </section>

        {/* Recent Earnings */}

        <section className="earnings-history-card">
          <div className="earnings-section-header">
            <div>
              <span>EARNING HISTORY</span>
              <h2>Recent Earnings</h2>
            </div>

            <span className="earnings-count">
              {recentEarnings.length} Records
            </span>
          </div>

          <div className="earnings-list">
            {recentEarnings.map((earning) => (
              <div className="earning-row" key={earning.id}>
                <div className="earning-service-icon">₹</div>

                <div className="earning-details">
                  <h3>{earning.service}</h3>

                  <p>
                    {earning.customer} • {earning.date}
                  </p>
                </div>

                <div className="earning-amount">
                  <strong>₹{earning.amount.toLocaleString("en-IN")}</strong>

                  <span
                    className={
                      earning.status === "PAID"
                        ? "earning-status paid"
                        : "earning-status pending"
                    }
                  >
                    {earning.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Information */}

        <section className="earnings-info-card">
          <div className="earnings-info-icon">₹</div>

          <div>
            <span>PAYMENT INFORMATION</span>

            <h3>Earnings are updated after completed services.</h3>

            <p>
              Payment details and payout processing will be connected to the
              backend later.
            </p>
          </div>
        </section>

        <footer className="technician-earnings-footer">
          <span>●</span>
          HomeEase Technician Portal
        </footer>
      </div>
    </div>
  );
}

export default TechnicianEarnings;
