import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import "./RatingReview.css";

function RatingReview() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const serviceRequestId = searchParams.get("serviceRequestId");

  // Temporary customer ID for development
  const customer = getDemoCustomer();
  const customerId = customer.customerId || customer.id;

  const [service, setService] = useState(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // =========================================================
  // LOAD SERVICE REQUEST
  // =========================================================

  useEffect(() => {
    if (!serviceRequestId) {
      setError("Service request ID is missing.");
      setLoading(false);
      return;
    }

    fetchServiceRequest();
  }, [serviceRequestId]);

  const fetchServiceRequest = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `http://localhost:8080/api/service-requests/${serviceRequestId}`,
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch service request (${response.status})`);
      }

      const data = await response.json();

      if (data.status !== "COMPLETED") {
        setError("Only completed services can be reviewed.");
        setService(null);
        return;
      }

      setService(data);
    } catch (error) {
      console.error("Service request error:", error);

      setError(error.message || "Unable to load service details.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // SUBMIT REVIEW
  // =========================================================

  const submitReview = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    // Validate rating
    if (rating === 0) {
      setError("Please select a rating.");
      return;
    }

    // Validate request ID
    if (!serviceRequestId) {
      setError("Service request ID is missing.");
      return;
    }

    // Validate service
    if (!service) {
      setError("Service details are unavailable.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("http://localhost:8080/api/reviews", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          customerId: customerId,
          serviceRequestId: Number(serviceRequestId),
          rating: rating,
          comment: review.trim(),
        }),
      });

      // -----------------------------------------------------
      // Safely read backend response
      // -----------------------------------------------------

      const responseText = await response.text();

      let data = null;

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText);
        } catch (parseError) {
          console.error("Backend returned non-JSON response:", responseText);
        }
      }

      // -----------------------------------------------------
      // Handle backend error
      // -----------------------------------------------------

      if (!response.ok) {
        const backendMessage =
          data?.message ||
          data?.error ||
          responseText ||
          `Request failed with status ${response.status}`;

        throw new Error(backendMessage);
      }

      // -----------------------------------------------------
      // Success
      // -----------------------------------------------------

      setMessage("Thank you! Your review has been submitted successfully.");

      setRating(0);
      setReview("");

      console.log("Review created:", data);
    } catch (error) {
      console.error("Review submission error:", error);

      setError(error.message || "Unable to submit review. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // =========================================================
  // LOADING SCREEN
  // =========================================================

  if (loading) {
    return (
      <div className="rating-page">
        <div className="rating-loading">
          <div className="rating-loader"></div>

          <p>Loading service details...</p>
        </div>
      </div>
    );
  }

  // =========================================================
  // ERROR SCREEN
  // =========================================================

  if (error && !service) {
    return (
      <div className="rating-page">
        <div className="rating-container">
          <button className="rating-back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>

          <div className="rating-error">
            <div className="rating-error-icon">⚠️</div>

            <h2>Unable to review service</h2>

            <p>{error}</p>

            <button className="rating-back-action" onClick={() => navigate(-1)}>
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN PAGE
  // =========================================================

  return (
    <div className="rating-page">
      <div className="rating-container">
        {/* Header */}

        <div className="rating-header">
          <button className="rating-back-button" onClick={() => navigate(-1)}>
            ← Back
          </button>

          <span>HomeEase</span>

          <h1>Rate Your Service</h1>

          <p>Your feedback helps us maintain better service quality.</p>
        </div>

        {/* Review Form */}

        <form className="rating-card" onSubmit={submitReview}>
          {/* Service Summary */}

          <div className="service-summary">
            <span className="service-label">Completed Service</span>

            <h2>{service?.serviceCategory || "Home Service"}</h2>

            <p>{service?.description || "Service completed successfully."}</p>

            <span className="completed-status">✓ Completed</span>
          </div>

          {/* Rating */}

          <div className="rating-section">
            <h3>How was your experience?</h3>

            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  className={star <= rating ? "star active" : "star"}
                  onClick={() => {
                    setRating(star);
                    setMessage("");
                    setError("");
                  }}
                  aria-label={`Rate ${star} stars`}
                >
                  ★
                </button>
              ))}
            </div>

            <p className="rating-hint">
              {rating === 0 ? "Select a rating" : `${rating} out of 5 stars`}
            </p>
          </div>

          {/* Review */}

          <div className="review-section">
            <label htmlFor="review">Share your experience</label>

            <textarea
              id="review"
              value={review}
              onChange={(event) => {
                setReview(event.target.value);
                setMessage("");
                setError("");
              }}
              placeholder="Tell us about the service..."
              maxLength={1000}
              rows={5}
            />

            <span className="character-count">{review.length}/1000</span>
          </div>

          {/* Success Message */}

          {message && <div className="rating-success">✓ {message}</div>}

          {/* Error Message */}

          {error && <div className="rating-message">{error}</div>}

          {/* Submit */}

          <button type="submit" className="submit-rating" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RatingReview;

