import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { demoFetch as fetch } from "../services/demoApi";
import "./CustomerStatus.css";

const demoPrices = { Plumbing: 299, Electrical: 349, "AC repair": 499, Cleaning: 399, Painting: 999, Carpentry: 349 };

function CustomerStatus() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // =========================================================
  // TEMPORARY DEVELOPMENT REQUEST ID
  // =========================================================

  const requestId = searchParams.get("requestId") || "1";

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState(false);
  const [paymentMessage, setPaymentMessage] = useState("");

  const payDemo = async () => {
    try {
      setPaying(true);
      setPaymentMessage("");
      const response = await fetch(`http://localhost:8080/api/payments/demo-checkout?requestId=${request.requestId}`, { method: "POST" });
      const payment = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payment.error || payment.message || "Unable to record the demo payment.");
      setRequest((current) => ({ ...current, status: "PAID" }));
      setPaymentMessage(`Demo payment recorded: ₹${Number(payment.amount).toFixed(2)}. No real money was charged.`);
    } catch (paymentError) {
      setPaymentMessage(paymentError.message || "Unable to record the demo payment.");
    } finally {
      setPaying(false);
    }
  };

  useEffect(() => {
    let active = true;
    const loadRequest = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/service-requests/${requestId}`);
        if (!response.ok) throw new Error("That request isn't available. Try booking a service first.");
        const saved = await response.json();
        if (active) { setRequest(saved); setError(""); setLoading(false); }
      } catch (loadError) {
        if (active) { setError(loadError.message || "Unable to load service request."); setLoading(false); }
      }
    };
    loadRequest();
    const interval = setInterval(loadRequest, 5000);
    return () => { active = false; clearInterval(interval); };
  }, [requestId]);

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="status-page">
        <div className="loading-card">
          <div className="loader"></div>

          <p>Loading service details...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error || !request) {
    return (
      <div className="status-page">
        <div className="error-card">
          <div
            style={{
              fontSize: "32px",
              marginBottom: "12px",
            }}
          >
            ⚠️
          </div>

          <h2>Unable to load service request</h2>

          <p>{error || "We couldn't load the request details."}</p>

          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: "15px",
              padding: "10px 16px",
              border: "none",
              borderRadius: "8px",
              background: "#4f46e5",
              color: "white",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // SERVICE STATUS
  // =========================================================

  const steps = [
    {
      key: "PENDING",
      title: "Request Submitted",
      description: "Your service request has been received.",
    },
    {
      key: "ACCEPTED",
      title: "Technician Accepted",
      description: "A technician has accepted your request.",
    },
    {
      key: "IN_PROGRESS",
      title: "Work In Progress",
      description: "The technician is working on your service.",
    },
    {
      key: "COMPLETED",
      title: "Service Completed",
      description: "Your service has been successfully completed.",
    },
    {
      key: "PAID",
      title: "Payment Complete",
      description: "Your service payment has been recorded.",
    },
  ];

  const statusOrder = ["PENDING", "ACCEPTED", "IN_PROGRESS", "COMPLETED", "PAID"];

  const currentIndex = statusOrder.indexOf(request.status);
  const demoAmount = demoPrices[request.serviceCategory] ?? 499;

  const isRejected = request.status === "REJECTED";

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="status-page">
      <div className="status-container">
        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="status-header">
          <div>
            <p className="brand-name">HomeEase</p>

            <h1>Service Tracking</h1>

            <p className="header-subtitle">
              Track your home service request in real time.
            </p>
          </div>

          <div className="request-badge">Request #{request.requestId}</div>
        </div>

        {/* =====================================================
            SERVICE CARD
        ===================================================== */}

        <div className="service-card">
          <div className="service-top">
            <div>
              <span className="service-label">SERVICE CATEGORY</span>

              <h2>{request.serviceCategory || "Home Service"}</h2>
            </div>

            <div className="current-status">
              <span className="status-dot"></span>

              {request.status}
            </div>
          </div>

          <div className="service-info">
            <div className="info-item">
              <span className="info-icon">📍</span>

              <div>
                <span>Location</span>

                <strong>{request.address || "Not specified"}</strong>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">🛠</span>

              <div>
                <span>Issue</span>

                <strong>{request.description || "No description"}</strong>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📅</span>

              <div>
                <span>Preferred Date</span>

                <strong>{request.preferredDate || "Not specified"}</strong>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">⏰</span>

              <div>
                <span>Preferred Time</span>

                <strong>{request.preferredTime || "Not specified"}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            REJECTED STATE
        ===================================================== */}

        {isRejected ? (
          <div className="timeline-card">
            <div className="section-heading">
              <div>
                <span className="section-label">SERVICE UPDATE</span>

                <h2>Request Rejected</h2>
              </div>

              <span
                className="progress-count"
                style={{
                  background: "#fff0f0",
                  color: "#c73737",
                }}
              >
                REJECTED
              </span>
            </div>

            <p
              style={{
                margin: 0,
                color: "#7a8395",
                fontSize: "14px",
                lineHeight: "1.6",
              }}
            >
              Unfortunately, this service request was rejected by the
              technician.
            </p>
          </div>
        ) : (
          /* ===================================================
             NORMAL TIMELINE
          =================================================== */

          <div className="timeline-card">
            <div className="section-heading">
              <div>
                <span className="section-label">LIVE UPDATE</span>

                <h2>Service Progress</h2>
              </div>

              <span className="progress-count">
                {currentIndex + 1} / {steps.length}
              </span>
            </div>

            <div className="timeline">
              {steps.map((step, index) => {
                const completed = index < currentIndex;

                const active = index === currentIndex;

                return (
                  <div
                    className={`timeline-step ${completed ? "completed" : ""} ${
                      active ? "active" : ""
                    }`}
                    key={step.key}
                  >
                    <div className="timeline-marker">
                      {completed || active ? "✓" : index + 1}
                    </div>

                    {index !== steps.length - 1 && (
                      <div
                        className={`timeline-line ${
                          index < currentIndex ? "filled" : ""
                        }`}
                      ></div>
                    )}

                    <div className="timeline-content">
                      <h3>{step.title}</h3>

                      <p>{step.description}</p>

                      {active && (
                        <span className="active-label">Current Status</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {request.status === "COMPLETED" && (
              <div style={{ marginTop: 18, padding: 16, borderRadius: 12, background: "#f1f7f2", border: "1px solid #dceade" }}>
                <strong style={{ color: "#284f38" }}>Service complete — ready for payment</strong>
                <p style={{ margin: "6px 0 12px", color: "#68786c", fontSize: 13 }}>Demo amount: ₹{demoAmount.toFixed(2)}. This records a sample payment only; it does not charge real money.</p>
                <button type="button" onClick={payDemo} disabled={paying} style={{ width: "100%", padding: 13, border: 0, borderRadius: 9, background: "#34775a", color: "white", fontWeight: 700, cursor: paying ? "wait" : "pointer" }}>
                  {paying ? "Recording demo payment…" : `Pay ₹${demoAmount.toFixed(2)} (demo)`}
                </button>
                {paymentMessage && <p role="status" style={{ margin: "10px 0 0", color: "#42684c", fontSize: 13 }}>{paymentMessage}</p>}
              </div>
            )}

            {request.status === "PAID" && (
              <div style={{ marginTop: 16, textAlign: "center" }}>
                {paymentMessage && <p role="status" style={{ color: "#42684c", fontSize: 13 }}>{paymentMessage}</p>}
                <button type="button" onClick={() => navigate("/customer/payments")} style={{ padding: "11px 16px", border: "1px solid #d7e5d9", borderRadius: 9, background: "white", color: "#34775a", fontWeight: 700, cursor: "pointer" }}>View payment history →</button>
              </div>
            )}

            {/* RATE SERVICE */}

            {["COMPLETED", "PAID"].includes(request.status) && (
              <button
                onClick={() =>
                  navigate(
                    `/customer/rating?serviceRequestId=${request.requestId}`,
                  )
                }
                style={{
                  width: "100%",
                  marginTop: "10px",
                  padding: "13px",
                  border: "none",
                  borderRadius: "10px",
                  background: "#4f46e5",
                  color: "white",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                }}
              >
                Rate This Service →
              </button>
            )}
          </div>
        )}

        {/* =====================================================
            FOOTER
        ===================================================== */}

        <div className="footer-note">
          <span>●</span>
          Your service information is securely managed by HomeEase.
        </div>
      </div>
    </div>
  );
}

export default CustomerStatus;
