
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="premium-footer">
      <div className="footer-container">

        <div className="footer-main">

          {/* BRAND */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span>🚗</span>
              <div>
                Smart<span>Car</span>
                <small>RENTAL SYSTEM</small>
              </div>
            </Link>

            <p>
              Making every journey easier, safer and more
              comfortable. Find your perfect ride with
              Smart Car Rental.
            </p>

            <div className="footer-socials">
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a>
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/cars">Explore Cars</Link>
            <Link to="/bookings">My Bookings</Link>
            <Link to="/register">Create Account</Link>
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <h3>Our Services</h3>
            <Link to="/cars">Car Rental</Link>
            <Link to="/cars">Luxury Cars</Link>
            <Link to="/cars">Family Travel</Link>
            <Link to="/cars">Explore Collection</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>
            <p>📍 Your Journey Starts Here</p>
            <p>🚘 Smart Car Rental</p>
            <p>✉️ Contact our support team</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Smart Car Rental Management System.
            All Rights Reserved.
          </p>

          <p className="footer-made">
            Designed for Better Journeys <span>♥</span>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
