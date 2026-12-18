import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDemoCustomer, updateDemoCustomerProfile } from "../services/demoStore";
import "./CustomerProfile.css";

function CustomerProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(() => ({ address: "Chennai, Tamil Nadu", ...getDemoCustomer() }));
  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    updateDemoCustomerProfile(profile);
    setSavedMessage("Your profile has been saved in this browser.");
  };

  return (
    <div className="customer-profile-page">
      <div className="customer-profile-container">
        {/* Header */}
        <header className="customer-profile-header">
          <div>
            <span className="profile-brand">HomeEase</span>
            <h1>My Profile</h1>
            <p>View and manage your customer account details.</p>
          </div>

          <button
            className="profile-back-button"
            onClick={() => navigate("/customer/dashboard")}
          >
            ← Dashboard
          </button>
        </header>

        {/* Profile Summary */}
        <section className="customer-profile-summary">
          <div className="profile-avatar">{profile.name.charAt(0)}</div>

          <div className="profile-summary-info">
            <span className="profile-label">CUSTOMER ACCOUNT</span>
            <h2>{profile.name}</h2>
            <p>{profile.email}</p>

            <div className="profile-active-status">
              <span></span>
              Active Customer
            </div>
          </div>
        </section>

        {/* Profile Form */}
        <section className="customer-profile-card">
          <div className="profile-card-heading">
            <span>ACCOUNT INFORMATION</span>
            <h2>Personal Details</h2>
            <p>Update your personal information below.</p>
          </div>

          <form onSubmit={handleSave}>
            {savedMessage && <p className="profile-active-status" role="status">✓ {savedMessage}</p>}
            <div className="profile-form-grid">
              <div className="profile-form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={profile.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="profile-form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={profile.address}
                  onChange={handleChange}
                  placeholder="Enter your address"
                  required
                />
              </div>
            </div>

            <div className="profile-form-actions">
              <button
                type="button"
                className="profile-cancel-button"
                onClick={() => navigate("/customer/dashboard")}
              >
                Cancel
              </button>

              <button type="submit" className="profile-save-button">
                Save Changes
              </button>
            </div>
          </form>
        </section>

        {/* Account Information */}
        <section className="customer-account-info-card">
          <div>
            <span>ACCOUNT STATUS</span>
            <h3>Active</h3>
            <p>Your HomeEase customer account is currently active.</p>
          </div>

          <div className="account-info-icon">✓</div>
        </section>

        <footer className="customer-profile-footer">
          <span>●</span>
          HomeEase Customer Profile
        </footer>
      </div>
    </div>
  );
}

export default CustomerProfile;
