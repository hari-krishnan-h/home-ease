import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaymentHistory.css";

function PaymentHistory() {
  const navigate = useNavigate();

  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const customerId = customer.customerId || customer.id;

  useEffect(() => {
    fetchPaymentHistory();
  }, []);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/payments/customer/${customerId}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch payment history (${response.status})`);
      }

      const responseText = await response.text();

      let data = [];

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Invalid payment response:", responseText);

          throw new Error("Backend returned an invalid payment response.");
        }
      }

      setPayments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Payment history error:", error);

      setError(error.message || "Unable to load payment history.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toUpperCase()) {
      case "PAID":
        return "payment-status paid";

      case "PENDING":
        return "payment-status pending";

      case "FAILED":
        return "payment-status failed";

      default:
        return "payment-status";
    }
  };

  const totalAmount = payments.reduce(
    (total, payment) => total + (Number(payment.amount) || 0),
    0,
  );

  if (loading) {
    return (
      <div className="payment-history-page">
        <div className="payment-loading">
          <div className="payment-loader"></div>
          <p>Loading payment history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="payment-history-page">
        <div className="payment-loading">
          <div className="payment-error-icon">⚠️</div>

          <h2>Unable to load payments</h2>

          <p>{error}</p>

          <button className="payment-back-button" onClick={fetchPaymentHistory}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-history-page">
      <div className="payment-history-container">
        <button className="payment-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="payment-header">
          <span>HomeEase</span>

          <h1>Payment History</h1>

          <p>View your previous service payments and payment status.</p>
        </div>

        {/* Summary */}

        <div className="payment-summary">
          <div>
            <span>Total Payments</span>
            <strong>{payments.length}</strong>
          </div>

          <div>
            <span>Total Amount</span>

            <strong>₹{totalAmount.toFixed(2)}</strong>
          </div>
        </div>

        {/* Payment List */}

        <div className="payment-list">
          {payments.length === 0 ? (
            <div className="empty-payments">
              <div className="empty-payment-icon">₹</div>

              <h2>No payment history</h2>

              <p>Your completed service payments will appear here.</p>
            </div>
          ) : (
            payments.map((payment) => (
              <div className="payment-card" key={payment.paymentId}>
                <div className="payment-card-header">
                  <div>
                    <span className="payment-label">Payment ID</span>

                    <h3>#{payment.paymentId}</h3>
                  </div>

                  <span className={getStatusClass(payment.paymentStatus)}>
                    {payment.paymentStatus || "UNKNOWN"}
                  </span>
                </div>

                <div className="payment-details">
                  <div>
                    <span>Service Request</span>

                    <strong>#{payment.requestId || "N/A"}</strong>
                  </div>

                  <div>
                    <span>Amount</span>

                    <strong>₹{(Number(payment.amount) || 0).toFixed(2)}</strong>
                  </div>

                  <div>
                    <span>Payment Date</span>

                    <strong>
                      {payment.paymentDate
                        ? new Date(payment.paymentDate).toLocaleDateString()
                        : "Not available"}
                    </strong>
                  </div>
                </div>

                <button
                  className="invoice-button"
                  onClick={() =>
                    navigate(`/customer/invoice/${payment.paymentId}`)
                  }
                >
                  View Invoice →
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default PaymentHistory;

