import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CustomerReviews.css";

function CustomerReviews() {
  const navigate = useNavigate();

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const customerId = customer.customerId || customer.id;

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCustomerReviews();
  }, []);

  const fetchCustomerReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/reviews/customer/${customerId}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch reviews (${response.status})`);
      }

      const data = await response.json();

      setReviews(data);
    } catch (error) {
      console.error("Customer reviews error:", error);

      setError(error.message || "Unable to load your reviews.");
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const value = Math.round(Number(rating) || 0);

    return (
      <>
        {"★".repeat(value)}
        <span>{"★".repeat(5 - value)}</span>
      </>
    );
  };

  if (loading) {
    return (
      <div className="customer-reviews-page">
        <div className="customer-reviews-loading">
          <div className="customer-reviews-loader"></div>
          <p>Loading your reviews...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="customer-reviews-page">
        <div className="customer-reviews-loading">
          <div className="customer-reviews-error-icon">⚠️</div>

          <h2>Unable to load reviews</h2>

          <p>{error}</p>

          <button
            className="customer-reviews-retry"
            onClick={fetchCustomerReviews}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="customer-reviews-page">
      <div className="customer-reviews-container">
        <button className="customer-reviews-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="customer-reviews-header">
          <span>HomeEase</span>

          <h1>My Reviews</h1>

          <p>View the feedback you have submitted for completed services.</p>
        </div>

        <div className="customer-reviews-count">
          {reviews.length} review
          {reviews.length !== 1 ? "s" : ""}
        </div>

        {reviews.length === 0 ? (
          <div className="customer-reviews-empty">
            <div className="customer-reviews-empty-icon">★</div>

            <h2>No reviews yet</h2>

            <p>
              Your reviews will appear here after you rate a completed service.
            </p>

            <button
              className="customer-reviews-history-button"
              onClick={() => navigate("/customer/history")}
            >
              View Service History
            </button>
          </div>
        ) : (
          <div className="customer-reviews-list">
            {reviews.map((review) => (
              <div className="customer-review-card" key={review.reviewId}>
                <div className="customer-review-top">
                  <div>
                    <span className="customer-review-label">
                      Service Review
                    </span>

                    <h2>{review.technicianName || "Technician"}</h2>
                  </div>

                  <span className="customer-review-date">
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleDateString()
                      : "Date unavailable"}
                  </span>
                </div>

                <div className="customer-review-rating">
                  <div className="customer-review-stars">
                    {renderStars(review.rating)}
                  </div>

                  <strong>{review.rating}/5</strong>
                </div>

                <div className="customer-review-details">
                  <div>
                    <span>Service Request</span>

                    <strong>#{review.serviceRequestId}</strong>
                  </div>

                  <div>
                    <span>Technician</span>

                    <strong>{review.technicianName || "Not available"}</strong>
                  </div>
                </div>

                <div className="customer-review-comment">
                  <span>Your Review</span>

                  <p>{review.comment || "No written comment."}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CustomerReviews;

