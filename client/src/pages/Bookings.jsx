
        
         
import { Link } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";

function BookingsContent() {
  return (
    <main className="bookings-page">
      <section className="bookings-hero">
        <span className="bookings-eyebrow">
          CUSTOMER DASHBOARD
        </span>

        <h1>
          My <span>Bookings</span>
        </h1>

        <p>
          Manage your reservations and keep track of your journeys.
        </p>
      </section>

      <section className="bookings-content">
        <div className="booking-empty-card">
          <div className="booking-icon-wrapper">
            <span>📋</span>
          </div>

          <span className="booking-status-label">
            YOUR JOURNEY STARTS HERE
          </span>

          <h2>No Bookings Yet</h2>

          <p>
            You haven't made any car rental bookings yet.
            Explore our collection of vehicles and find the
            perfect ride for your next journey.
          </p>

          <Link to="/cars" className="booking-browse-button">
            Browse Available Cars <span>→</span>
          </Link>
        </div>

        <div className="booking-help-text">
          <span>💡</span>
          Need a car? Explore our available vehicles to get started.
        </div>
      </section>
    </main>
  );
}

function Bookings() {
  return (
    <ProtectedRoute>
      <BookingsContent />
    </ProtectedRoute>
  );
}

export default Bookings;
