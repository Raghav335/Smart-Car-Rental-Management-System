
        
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getRoleFromEmail } from "../utils/roles";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const role = getRoleFromEmail(email);

    const userData = {
      email,
      name: "Demo User",
      role,
    };

    login(userData, "demo-token");
    navigate(role === "author" ? "/author/dashboard" : "/");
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
            <span className="auth-tagline">YOUR JOURNEY, OUR PRIORITY</span>

            <h1>
              Every Journey
              <br />
              Begins With <span>Us.</span>
            </h1>

            <p>
              Discover convenient, comfortable and reliable car
              rentals. Sign in and get ready for your next adventure.
            </p>

            <div className="auth-benefits">
              <div>✓ Easy car booking</div>
              <div>✓ Comfortable journeys</div>
              <div>✓ Simple booking management</div>
            </div>
          </div>

          <p className="auth-panel-footer">
            Smart Car Rental Management System
          </p>
        </div>

        <div className="auth-form-panel">
          <div className="auth-mobile-logo">🚗 Smart Car Rental</div>

          <div className="auth-heading">
            <span>WELCOME BACK</span>
            <h2>Login to your account</h2>
            <p>Enter your details to continue your journey.</p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="auth-input-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="auth-submit-button" type="submit">
              Login to Account <span>→</span>
            </button>

            <p className="auth-switch-text">
              Don't have an account?{" "}
              <Link to="/register">Create Account</Link>
            </p>
          </form>

          <p className="auth-security-note">
            🔒 Your journey starts with a secure sign in.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Login;

          
         
