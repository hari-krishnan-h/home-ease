// src/pages/TechnicianProfile.jsx

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getDemoTechnician, updateDemoTechnicianProfile } from "../services/demoStore";
import "./TechnicianProfile.css";

function TechnicianProfile() {
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState(() => ({ experience: "5 Years", address: "Chennai, Tamil Nadu", bio: "Professional plumbing technician with experience in residential plumbing and pipe repair.", ...getDemoTechnician() }));
  const [savedMessage, setSavedMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    updateDemoTechnicianProfile(profile);
    setEditing(false);
    setSavedMessage("Your profile has been saved in this browser.");
  };

  return (
    <div className="technician-profile-page">
      <div className="technician-profile-container">
        <button
          className="technician-profile-back"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>

        <div className="technician-profile-header">
          <div>
            <span>HomeEase</span>
            <h1>My Profile</h1>
            <p>View and manage your technician information.</p>
          </div>

          <div className="technician-profile-avatar">
            {profile.name.charAt(0)}
          </div>
        </div>

        <form className="technician-profile-card" onSubmit={handleSubmit}>
          {savedMessage && <p className="technician-profile-success" role="status">✓ {savedMessage}</p>}
          <div className="profile-card-title">
            <div>
              <span>TECHNICIAN INFORMATION</span>
              <h2>Profile Details</h2>
            </div>

            {!editing && (
              <button
                type="button"
                className="profile-edit-button"
                onClick={() => setEditing(true)}
              >
                Edit Profile
              </button>
            )}
          </div>

          <div className="profile-grid">
            <div className="profile-input-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="profile-input-group">
              <label>Email Address</label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="profile-input-group">
              <label>Phone Number</label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="profile-input-group">
              <label>Service Category</label>

              <select
                name="category"
                value={profile.category}
                onChange={handleChange}
                disabled={!editing}
              >
                <option>Plumbing</option>
                <option>Electrical</option>
                <option>Cleaning</option>
                <option>Appliance Repair</option>
                <option>Carpentry</option>
              </select>
            </div>

            <div className="profile-input-group">
              <label>Experience</label>

              <input
                type="text"
                name="experience"
                value={profile.experience}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="profile-input-group">
              <label>Location</label>

              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!editing}
              />
            </div>

            <div className="profile-input-group full-width">
              <label>About Me</label>

              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                disabled={!editing}
                rows="4"
              />
            </div>
          </div>

          {editing && (
            <div className="profile-actions">
              <button type="submit" className="profile-save-button">
                Save Changes
              </button>

              <button
                type="button"
                className="profile-cancel-button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
            </div>
          )}
        </form>

        <div className="technician-profile-summary">
          <div>
            <span>RATING</span>
            <strong>★ 4.8</strong>
          </div>

          <div>
            <span>COMPLETED JOBS</span>
            <strong>24</strong>
          </div>

          <div>
            <span>ACCOUNT STATUS</span>
            <strong className="profile-active">● Active</strong>
          </div>
        </div>

        <footer className="technician-profile-footer">
          <span>●</span>
          HomeEase Technician Portal
        </footer>
      </div>
    </div>
  );
}

export default TechnicianProfile;
