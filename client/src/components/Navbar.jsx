
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const NAV_LINKS = {
  guest: [{ to: "/", label: "Home" }],
  customer: [
    { to: "/", label: "Home" },
    { to: "/cars", label: "Explore Cars" },
    { to: "/bookings", label: "My Bookings" },
  ],
  author: [
    { to: "/", label: "Home" },
    { to: "/author/dashboard", label: "Dashboard" },
    { to: "/author/cars", label: "Manage Cars" },
  ],
};

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const role = user ? user.role : "guest";
  const links = NAV_LINKS[role] || NAV_LINKS.guest;

  const isActive = (path) => location.pathname === path;

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    closeMenu();
    logout();
  };

  return (
    <header className="site-header">
      <nav className="main-navbar">
        <Link to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">🚗</span>
          <span className="brand-text">
            Smart<span>Car</span>
            <small>RENTAL SYSTEM</small>
          </span>
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          type="button"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`navbar-menu ${menuOpen ? "show" : ""}`}>
          <div className="navbar-links">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={`nav-link ${
                  isActive(link.to) ? "active" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="navbar-actions">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="login-link"
                  onClick={closeMenu}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="nav-register"
                  onClick={closeMenu}
                >
                  Get Started <span>→</span>
                </Link>
              </>
            ) : (
              <>
                <span className="user-greeting">
                  Hello, {user.name || "User"}
                </span>

                <button
                  className="logout-button"
                  onClick={handleLogout}
                  type="button"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
