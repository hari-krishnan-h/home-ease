import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Invoice.css";

function Invoice() {
  const navigate = useNavigate();
  const { paymentId } = useParams();

  const [payment, setPayment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const customerId = customer.customerId || customer.id;

  useEffect(() => {
    fetchPayment();
  }, [paymentId]);

  const fetchPayment = async () => {
    try {
      setLoading(true);
      setError("");

      if (!paymentId) {
        throw new Error("Payment ID is missing.");
      }

      const response = await fetch(
        `http://localhost:8080/api/payments/customer/${customerId}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch payment (${response.status})`);
      }

      const responseText = await response.text();

      let payments = [];

      if (responseText.trim()) {
        try {
          payments = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Invalid payment response:", responseText);

          throw new Error("Backend returned an invalid payment response.");
        }
      }

      const selectedPayment = payments.find(
        (item) => String(item.paymentId) === String(paymentId),
      );

      if (!selectedPayment) {
        throw new Error("Payment not found.");
      }

      setPayment(selectedPayment);
    } catch (error) {
      console.error("Invoice error:", error);

      setError(error.message || "Unable to load invoice.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="invoice-page">
        <div className="invoice-loading">
          <div className="invoice-loader"></div>

          <p>Loading invoice...</p>
        </div>
      </div>
    );
  }

  if (error || !payment) {
    return (
      <div className="invoice-page">
        <div className="invoice-loading">
          <div className="invoice-error-icon">⚠️</div>

          <h2>Unable to load invoice</h2>

          <p>{error || "Payment information is unavailable."}</p>

          <button className="invoice-back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      </div>
    );
  }

  const amount = Number(payment.amount) || 0;

  const status = payment.paymentStatus?.toUpperCase() || "UNKNOWN";

  return (
    <div className="invoice-page">
      <div className="invoice-container">
        <button className="invoice-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="invoice-card">
          {/* Header */}

          <div className="invoice-header">
            <div>
              <span className="invoice-brand">HomeEase</span>

              <h1>Invoice</h1>

              <p>Home Service Management Platform</p>
            </div>

            <div className="invoice-id">Invoice #{payment.paymentId}</div>
          </div>

          <div className="invoice-divider"></div>

          {/* Details */}

          <div className="invoice-details">
            <div>
              <span>Payment ID</span>

              <strong>#{payment.paymentId}</strong>
            </div>

            <div>
              <span>Service Request</span>

              <strong>#{payment.requestId || "N/A"}</strong>
            </div>

            <div>
              <span>Payment Date</span>

              <strong>
                {payment.paymentDate
                  ? new Date(payment.paymentDate).toLocaleDateString()
                  : "Not available"}
              </strong>
            </div>

            <div>
              <span>Status</span>

              <strong
                className={
                  status === "PAID" ? "invoice-paid" : "invoice-pending"
                }
              >
                {status}
              </strong>
            </div>
          </div>

          <div className="invoice-divider"></div>

          {/* Service */}

          <div className="invoice-service">
            <div>
              <span>Service</span>

              <h2>Home Service</h2>

              <p>Service Request #{payment.requestId || "N/A"}</p>
            </div>

            <strong>₹{amount.toFixed(2)}</strong>
          </div>

          {/* Total */}

          <div className="invoice-total">
            <span>Total Amount</span>

            <strong>₹{amount.toFixed(2)}</strong>
          </div>

          {/* Footer */}

          <div className="invoice-footer">
            <p>Thank you for choosing HomeEase.</p>

            <span>This is a system-generated invoice.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Invoice;

