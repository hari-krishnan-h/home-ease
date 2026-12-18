import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpCustomer } from "../services/auth";
import "./CustomerRegister.css";

function CustomerRegister() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const { name, email, phone, address, password, confirmPassword } = formData;

    // =========================
    // REQUIRED FIELD VALIDATION
    // =========================

    if (
      !name.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !password ||
      !confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    // =========================
    // NAME VALIDATION
    // =========================

    if (name.trim().length < 3) {
      setError("Name must contain at least 3 characters.");
      return;
    }

    // =========================
    // EMAIL VALIDATION
    // =========================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // =========================
    // PHONE VALIDATION
    // =========================

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    // =========================
    // PASSWORD VALIDATION
    // =========================

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    // =========================
    // CONFIRM PASSWORD
    // =========================

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      await signUpCustomer({ name: name.trim(), email: email.trim(), phone, address: address.trim(), password });
      setError("");
      navigate("/customer/dashboard");
    } catch (registrationError) {
      setError(registrationError.message || "We couldn't create your account. Please try again.");
    }
  };

  return (
    <div className="customer-register-page">
      <div className="customer-register-container">
        {/* =========================
            HEADER
        ========================= */}

        <div className="customer-register-header">
          <span>HomeEase</span>

          <h1>Create Customer Account</h1>

          <p>Register to manage your home service requests easily.</p>
        </div>

        {/* =========================
            REGISTER CARD
        ========================= */}

        <div className="customer-register-card">
          <form onSubmit={handleSubmit}>
            {/* FULL NAME */}

            <div className="register-input-group">
              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* EMAIL */}

            <div className="register-input-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* PHONE */}

            <div className="register-input-group">
              <label htmlFor="phone">Phone Number</label>

              <input
                id="phone"
                name="phone"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                placeholder="Enter 10-digit phone number"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            {/* ADDRESS */}

            <div className="register-input-group">
              <label htmlFor="address">Address</label>

              <textarea
                id="address"
                name="address"
                rows="3"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            {/* PASSWORD */}

            <div className="register-input-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {/* CONFIRM PASSWORD */}

            <div className="register-input-group">
              <label htmlFor="confirmPassword">Confirm Password</label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            {/* ERROR MESSAGE */}

            {error && <div className="register-error">{error}</div>}

            {/* SUCCESS MESSAGE */}

            {success && <div className="register-success">{success}</div>}

            {/* SUBMIT */}

            <button type="submit" className="register-submit-button">
              Create Account
            </button>
          </form>

          {/* LOGIN LINK */}

          <div className="register-login-link">
            <span>Already have an account?</span>

            <button type="button" onClick={() => navigate("/customer/login")}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerRegister;
