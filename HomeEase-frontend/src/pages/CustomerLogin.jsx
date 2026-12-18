import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, backendEnabled } from "../services/auth";
import "./CustomerLogin.css";

function CustomerLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!password) {
      newErrors.password = "Password is required.";
    } else if (password.length < (backendEnabled ? 8 : 6)) {
      newErrors.password = `Password must be at least ${backendEnabled ? 8 : 6} characters.`;
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!validateForm()) {
      return;
    }

    try { await signIn("CUSTOMER", email, password); navigate("/customer/dashboard"); }
    catch (loginError) { setMessage(loginError.message || "Unable to sign in. Please check your details."); }
  };

  return (
    <div className="customer-login-page">
      <div className="customer-login-container">
        {/* Left Side */}
        <div className="customer-login-info">
          <span className="login-brand">HomeEase</span>

          <h1>Welcome Back</h1>

          <p>
            Login to manage your home service requests, track technicians,
            payments, reviews, and more.
          </p>

          <div className="login-features">
            <div className="login-feature">
              <span>✓</span>
              <div>
                <strong>Manage Services</strong>
                <p>Track all your home service requests.</p>
              </div>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <div>
                <strong>Track Progress</strong>
                <p>Stay updated with your technician.</p>
              </div>
            </div>

            <div className="login-feature">
              <span>✓</span>
              <div>
                <strong>Easy Payments</strong>
                <p>View your payments and invoices.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Login Card */}
        <div className="customer-login-card">
          <div className="login-card-header">
            <h2>Customer Login</h2>

            <p>Sign in to see your HomeEase services.</p>
          </div>

          {!backendEnabled && <div className="login-message">Demo mode: use any valid email and a password with at least 6 characters.</div>}

          <form onSubmit={handleSubmit}>
            {/* Email */}
            <div className="login-input-group">
              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    email: "",
                  }));
                  setMessage("");
                }}
              />

              {errors.email && (
                <span className="login-error">{errors.email}</span>
              )}
            </div>

            {/* Password */}
            <div className="login-input-group">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setErrors((previous) => ({
                    ...previous,
                    password: "",
                  }));
                  setMessage("");
                }}
              />

              {errors.password && (
                <span className="login-error">{errors.password}</span>
              )}
            </div>

            {/* Remember */}
            <div className="login-options">
              <label className="remember-me">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() =>
                  setMessage("Password recovery will be added later.")
                }
              >
                Forgot Password?
              </button>
            </div>

            {/* Message */}
            {message && <div className="login-message">✓ {message}</div>}

            {/* Submit */}
            <button type="submit" className="customer-login-button">
              Login
            </button>
          </form>

          {/* Register */}
          <div className="register-link">
            <span>Don't have an account?</span>

            <button
              type="button"
              onClick={() => navigate("/customer/register")}
            >
              Create Account
            </button>
          </div>

          {/* Back */}
          <button
            type="button"
            className="login-back-button"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomerLogin;
