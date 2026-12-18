import { demoFetch as fetch } from "../services/demoApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./TechnicianReviews.css";

function TechnicianReviews() {
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Temporary technician ID for development
  const technicianId = 1;

  useEffect(() => {
    fetchTechnicianReviews();
  }, []);

  const fetchTechnicianReviews = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/reviews/technician/${technicianId}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch reviews (${response.status})`);
      }

      const data = await response.json();

      setReviews(data);
    } catch (error) {
      console.error("Technician reviews error:", error);

      setError(error.message || "Unable to load technician reviews.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // RATING SUMMARY
  // =========================================================

  const totalReviews = reviews.length;

  const averageRating =
    totalReviews === 0
      ? 0
      : reviews.reduce(
          (total, review) => total + Number(review.rating || 0),
          0,
        ) / totalReviews;

  const roundedAverage = Math.round(averageRating);

  // =========================================================
  // STAR DISPLAY
  // =========================================================

  const renderStars = (rating) => {
    const roundedRating = Math.round(Number(rating) || 0);

    return (
      <>
        {"★".repeat(roundedRating)}
        <span>{"★".repeat(5 - roundedRating)}</span>
      </>
    );
  };

  // =========================================================
  // LOADING
  // =========================================================

  if (loading) {
    return (
      <div className="technician-reviews-page">
        <div className="reviews-loading">
          <div className="reviews-loader"></div>

          <p>Loading reviews...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR
  // =========================================================

  if (error) {
    return (
      <div className="technician-reviews-page">
        <div className="reviews-loading">
          <div className="no-reviews-icon">⚠️</div>

          <h2>Unable to load reviews</h2>

          <p>{error}</p>

          <button
            className="reviews-back-button"
            onClick={fetchTechnicianReviews}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="technician-reviews-page">
      <div className="technician-reviews-container">
        {/* Back */}

        <button className="reviews-back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        {/* Header */}

        <div className="reviews-header">
          <span>HomeEase</span>

          <h1>Technician Reviews</h1>

          <p>See what customers say about the service.</p>
        </div>

        {/* Rating Summary */}

        <div className="rating-summary-card">
          <div className="average-rating">
            <strong>{averageRating.toFixed(1)}</strong>

            <div className="summary-stars">{renderStars(roundedAverage)}</div>

            <p>
              Based on {totalReviews} review
              {totalReviews !== 1 ? "s" : ""}
            </p>
          </div>
        </div>

        {/* Reviews */}

        <div className="reviews-list">
          {reviews.length === 0 ? (
            <div className="no-reviews">
              <div className="no-reviews-icon">★</div>

              <h2>No reviews yet</h2>

              <p>Customer reviews will appear here after completed services.</p>
            </div>
          ) : (
            reviews.map((review) => (
              <div className="review-card" key={review.reviewId}>
                <div className="review-top">
                  <div>
                    <h3>{review.customerName || "Customer Review"}</h3>

                    <div className="review-stars">
                      {renderStars(review.rating)}
                    </div>
                  </div>

                  <span className="review-date">
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleDateString()
                      : "Date unavailable"}
                  </span>
                </div>

                <p className="review-text">
                  {review.comment || "No written review."}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default TechnicianReviews;

