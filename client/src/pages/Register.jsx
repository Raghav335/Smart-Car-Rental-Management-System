

  
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      role: "customer",
    };

    const demoToken = "demo-token";

    login(userData, demoToken);
    navigate("/");
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        <div className="auth-info-panel">
          <div className="auth-brand">
            <span>🚗</span>
            Smart Car Rental
          </div>

          <div className="auth-info-content">
            <span className="auth-tagline">
              START YOUR JOURNEY TODAY
            </span>

            <h1>
              Your Next
              <br />
              Adventure <span>Awaits.</span>
            </h1>

            <p>
              Create your account and discover a smarter way
              to rent cars. Comfortable rides and memorable
              journeys are just a few clicks away.
            </p>

            <div className="auth-benefits">
              <div>✓ Quick and easy registration</div>
              <div>✓ Explore multiple car options</div>
              <div>✓ Manage your rental journey</div>
            </div>
          </div>

          <p className="auth-panel-footer">
            Smart Car Rental Management System
          </p>
        </div>

        <div className="auth-form-panel">
          <div className="auth-mobile-logo">
            🚗 Smart Car Rental
          </div>

          <div className="auth-heading">
            <span>JOIN OUR COMMUNITY</span>
            <h2>Create your account</h2>
            <p>Fill in your details to get started.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label htmlFor="register-name">Full Name</label>
              <input
                id="register-name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-email">Email Address</label>
              <input
                id="register-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="auth-submit-button" type="submit">
              Create Account <span>→</span>
            </button>

            <p className="auth-switch-text">
              Already have an account?{" "}
              <Link to="/login">Login</Link>
            </p>
          </form>

          <p className="auth-security-note">
            🔒 Start your journey with Smart Car Rental.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Register;
