
          
import { Link } from "react-router-dom";

const carCategories = [
  {
    title: "City Rides",
    description: "Perfect cars for everyday journeys and city travel.",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900",
    tag: "EVERYDAY COMFORT",
  },
  {
    title: "Luxury Cars",
    description: "Experience premium comfort and stylish journeys.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900",
    tag: "PREMIUM EXPERIENCE",
  },
  {
    title: "Family Trips",
    description: "Enjoy more space and comfort on every adventure.",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    tag: "MORE SPACE",
  },
];

const features = [
  {
    icon: "🚘",
    title: "Wide Car Collection",
    description:
      "Explore different vehicles and find the right car for your journey.",
  },
  {
    icon: "🔒",
    title: "Secure Booking",
    description:
      "Enjoy a simple booking experience with your account information protected.",
  },
  {
    icon: "⚡",
    title: "Easy Reservations",
    description:
      "Find your preferred vehicle and book it through a simple process.",
  },
  {
    icon: "💎",
    title: "Comfort First",
    description:
      "Choose a vehicle that matches your travel style and comfort needs.",
  },
];

function Home() {
  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-overlay"></div>

        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="badge-dot"></span>
              YOUR JOURNEY, YOUR WAY
            </div>

            <h1>
              Find Your Perfect Car.
              <br />
              <span>Drive Your Dreams.</span>
            </h1>

            <p className="hero-description">
              Discover the freedom of the road with Smart Car Rental.
              Find the perfect vehicle for every journey and make
              every mile memorable.
            </p>

            <div className="hero-buttons">
              <Link to="/cars" className="primary-hero-btn">
                Explore Cars <span>→</span>
              </Link>

              <Link to="/register" className="outline-hero-btn">
                Get Started
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <span>✓</span> Easy Booking
              </div>
              <div className="trust-item">
                <span>✓</span> Flexible Choices
              </div>
              <div className="trust-item">
                <span>✓</span> Simple Experience
              </div>
            </div>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span>01</span> / DISCOVER YOUR NEXT DRIVE
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="intro-section">
        <div className="intro-content">
          <div>
            <span className="section-eyebrow">SMART CAR RENTAL</span>
            <h2>Every Journey Deserves a Better Drive.</h2>
          </div>

          <p>
            From everyday city rides to unforgettable road trips,
            discover a convenient way to find your next car.
          </p>

          <Link to="/cars" className="text-link">
            Discover our cars <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CAR CATEGORIES */}
      <section className="categories-section">
        <div className="section-heading">
          <div>
            <span className="section-eyebrow">EXPLORE OUR COLLECTION</span>
            <h2>Find the Right Ride</h2>
            <p>
              Whatever the occasion, find a vehicle that fits your plans.
            </p>
          </div>

          <Link to="/cars" className="view-all-link">
            View All Cars <span>→</span>
          </Link>
        </div>

        <div className="categories-grid">
          {carCategories.map((car, index) => (
            <Link
              to="/cars"
              className="category-card"
              key={car.title}
            >
              <div className="category-image">
                <img
                  src={car.image}
                  alt={car.title}
                  loading="lazy"
                />
                <span className="category-number">
                  0{index + 1}
                </span>
                <span className="category-arrow">↗</span>
              </div>

              <div className="category-info">
                <span className="category-tag">{car.tag}</span>
                <h3>{car.title}</h3>
                <p>{car.description}</p>
                <span className="category-link">
                  Explore Collection →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-section">
        <div className="why-inner">
          <div className="section-heading why-heading">
            <div>
              <span className="section-eyebrow">
                THE SMARTER WAY TO TRAVEL
              </span>
              <h2>Why Choose Smart Car Rental?</h2>
              <p>
                Everything you need for a smooth and convenient
                car rental experience.
              </p>
            </div>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <div className="modern-feature-card" key={feature.title}>
                <div className="feature-top">
                  <span className="feature-icon">{feature.icon}</span>
                  <span className="feature-number">
                    0{index + 1}
                  </span>
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="steps-section">
        <div className="section-heading steps-heading">
          <div>
            <span className="section-eyebrow">SIMPLE PROCESS</span>
            <h2>Your Journey in Three Steps</h2>
            <p>Getting your next ride is simple and convenient.</p>
          </div>
        </div>

        <div className="steps-grid">
          <div className="step-card">
            <span className="step-number">01</span>
            <div className="step-icon">🔍</div>
            <h3>Explore Cars</h3>
            <p>Browse our collection and discover a car that suits you.</p>
          </div>

          <div className="step-card">
            <span className="step-number">02</span>
            <div className="step-icon">📅</div>
            <h3>Book Your Ride</h3>
            <p>Select your preferred car and complete your booking.</p>
          </div>

          <div className="step-card">
            <span className="step-number">03</span>
            <div className="step-icon">🛣️</div>
            <h3>Enjoy the Drive</h3>
            <p>Get ready for your next journey and enjoy the road.</p>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta-section">
        <div className="final-cta">
          <div className="cta-content">
            <span className="section-eyebrow">
              YOUR NEXT ADVENTURE STARTS HERE
            </span>

            <h2>
              Ready to Hit
              <br />
              <span>The Road?</span>
            </h2>

            <p>
              Your perfect ride is waiting. Explore our collection
              and find the car for your next journey.
            </p>

            <Link to="/cars" className="cta-button">
              Find Your Car <span>→</span>
            </Link>
          </div>

          <div className="cta-decoration">DRIVE.</div>
        </div>
      </section>

    </main>
  );
}

export default Home;
