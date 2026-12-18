import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { demoFetch as fetch } from "../services/demoApi";
import { getDemoCustomer } from "../services/demoStore";
import { backendEnabled } from "../services/auth";
import "./BookService.css";

function BookService() {
  const navigate = useNavigate();
  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    category: "Plumbing",
    description: "",
    address: "Chennai",
    preferredDate: "",
    preferredTime: "",
  });

  const [issueImages, setIssueImages] = useState([]);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);

    setIssueImages((previous) => [...previous, ...files]);

    // Allows selecting the same file again later
    event.target.value = "";
  };

  const removeImage = (indexToRemove) => {
    setIssueImages((previous) =>
      previous.filter((_, index) => index !== indexToRemove),
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");
    try {
      const details = { customerId: getDemoCustomer().customerId || getDemoCustomer().id, serviceCategory: form.category, description: form.description.trim(), address: form.address.trim(), preferredDate: form.preferredDate, preferredTime: form.preferredTime };
      let body = JSON.stringify(details);
      const headers = { "Content-Type": "application/json" };
      if (backendEnabled && issueImages[0]) { body = new FormData(); Object.entries(details).forEach(([key,value])=>body.append(key,value)); body.append("image",issueImages[0]); delete headers["Content-Type"]; }
      const response = await fetch("http://localhost:8080/api/service-requests", { method: "POST", headers, body });
      if (!response.ok) throw new Error("Your request couldn't be saved. Please check the details and try again.");
      const request = await response.json();
      navigate(`/customer/status?requestId=${request.requestId}`);
    } catch (error) {
      setSubmitError(error.message || "We couldn't save your request. Please try again.");
    }
  };

  return (
    <div className="book-service-page">
      <div className="book-service-container">
        <button className="book-service-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="book-service-header">
          <span>HomeEase</span>

          <h1>Book a Service</h1>

          <p>
            Tell us what service you need and we'll help you find the right
            technician.
          </p>
        </div>

        <form className="book-service-card" onSubmit={handleSubmit}>
          <div className="book-service-title">
            <span>SERVICE REQUEST</span>
            <h2>Request Home Service</h2>
          </div>

          <div className="book-service-grid">
            {/* Service Category */}

            <div className="book-input-group">
              <label htmlFor="category">Service Category</label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="Plumbing">Plumbing</option>
                <option value="Electrical">Electrical</option>
                <option value="Cleaning">Cleaning</option>
                <option value="Carpentry">Carpentry</option>
                <option value="AC repair">AC repair</option>
                <option value="Painting">Painting</option>
              </select>
            </div>

            {/* Service Location */}

            <div className="book-input-group">
              <label htmlFor="address">Service Location</label>

              <input
                id="address"
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter service location"
                required
              />
            </div>

            {/* Issue Description */}

            <div className="book-input-group full-width">
              <label htmlFor="description">Describe Your Issue</label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Example: Kitchen sink pipe is leaking and needs repair."
                rows="5"
                maxLength="500"
                required
              />

              <span className="book-character-count">
                {form.description.length}/500
              </span>
            </div>

            {/* Image Upload */}

            <div className="book-input-group full-width">
              <label htmlFor="issueImages">Upload Issue Images</label>

              <div className="book-image-upload">
                <input
                  id="issueImages"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageChange}
                />

                <div className="book-image-upload-text">
                  <span className="book-upload-icon">📷</span>

                  <div>
                    <strong>Add photos of the issue</strong>

                    <p>
                      Upload images to help the technician understand the
                      problem.
                    </p>
                  </div>
                </div>
              </div>

              {issueImages.length > 0 && (
                <div className="book-image-list">
                  {issueImages.map((image, index) => (
                    <div
                      className="book-image-item"
                      key={`${image.name}-${index}`}
                    >
                      <span className="book-image-name">📎 {image.name}</span>

                      <button
                        type="button"
                        className="book-image-remove"
                        onClick={() => removeImage(index)}
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Preferred Date */}

            <div className="book-input-group">
              <label htmlFor="preferredDate">Preferred Date</label>

              <input
                id="preferredDate"
                type="date"
                name="preferredDate"
                min={today}
                value={form.preferredDate}
                onChange={handleChange}
                required
              />
            </div>

            {/* Preferred Time */}

            <div className="book-input-group">
              <label htmlFor="preferredTime">Preferred Time</label>

              <input
                id="preferredTime"
                type="time"
                name="preferredTime"
                value={form.preferredTime}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {/* Note */}

          <div className="book-service-note">
            <span>💡</span>

            <p>
              Please provide accurate details and, if possible, upload photos so
              the technician can better understand your service requirement.
            </p>
          </div>

          {!backendEnabled && <div className="book-service-note" role="note">
            <span>✓</span>
            <p>Demo mode: your request is saved in this browser so you can try the booking flow.</p>
          </div>}

          {submitError && <p className="book-service-error" role="alert">{submitError}</p>}

          {/* Actions */}

          <div className="book-service-actions">
            <button
              type="button"
              className="book-cancel-button"
              onClick={() => navigate(-1)}
            >
              Cancel
            </button>

            <button type="submit" className="book-submit-button">
              Submit Request →
            </button>
          </div>
        </form>

        <footer className="book-service-footer">
          <span>●</span>
          HomeEase Customer Portal
        </footer>
      </div>
    </div>
  );
}

export default BookService;
