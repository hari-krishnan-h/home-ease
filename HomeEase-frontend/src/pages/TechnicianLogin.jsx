import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signIn, backendEnabled } from "../services/auth";
import "./TechnicianLogin.css";

function TechnicianLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    // Frontend-only validation
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    try {
      await signIn("TECHNICIAN", email, password);
      navigate("/technician/dashboard");
    } catch (loginError) {
      setError(loginError.message || "Unable to sign in. Please try again.");
    }
  };

  return (
    <div className="technician-login-page">
      <div className="technician-login-container">
        {/* Brand */}

        <div className="technician-login-brand">
          <span>HomeEase</span>

          <h1>Technician Login</h1>

          <p>Sign in to manage your service requests and jobs.</p>
        </div>

        {/* Login Card */}

        <div className="technician-login-card">
          <div className="technician-login-card-header">
            <div className="technician-login-icon">🛠</div>

            <div>
              <h2>Welcome Back</h2>

              <p>Login to your technician account.</p>
              {!backendEnabled && <small className="demo-login-note">Demo account: arun@homeease.demo. Any password works.</small>}
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Email */}

            <div className="technician-input-group">
              <label htmlFor="technician-email">Email Address</label>

              <input
                id="technician-email"
                type="email"
                value={email}
                placeholder="Enter your email"
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                }}
              />
            </div>

            {/* Password */}

            <div className="technician-input-group">
              <label htmlFor="technician-password">Password</label>

              <div className="technician-password-wrapper">
                <input
                  id="technician-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  placeholder="Enter your password"
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                />

                <button
                  type="button"
                  className="technician-password-toggle"
                  onClick={() => setShowPassword((previous) => !previous)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Forgot Password */}

            <div className="technician-login-options">
              <button
                type="button"
                onClick={() =>
                  setError("Password recovery will be connected later.")
                }
              >
                Forgot password?
              </button>
            </div>

            {/* Error */}

            {error && <div className="technician-login-error">⚠️ {error}</div>}

            {/* Submit */}

            <button type="submit" className="technician-login-submit">
              Login
            </button>
          </form>

          {/* Register */}

          <div className="technician-register-link">
            <span>Don't have a technician account?</span>

            <button
              type="button"
              onClick={() => navigate("/technician/register")}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Back */}

        <button className="technician-login-back" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="technician-login-footer">
          <span>●</span>
          HomeEase Technician Portal
        </div>
      </div>
    </div>
  );
}

export default TechnicianLogin;
