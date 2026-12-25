
          
         
      
import { useNavigate } from "react-router-dom";

function CarCard({ car }) {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate("/bookings");
  };

  return (
    <div className="car-card">
      <div className="car-card-image">
        <span className="car-type-badge">{car.type}</span>
        <div className="car-image-icon">🚘</div>
        <span className="car-image-caption">SMART CAR RENTAL</span>
      </div>

      <div className="car-card-content">
        <div className="car-card-heading">
          <div>
            <p className="car-brand">{car.brand}</p>
            <h2>{car.name}</h2>
          </div>
          <span className="car-card-category">{car.type}</span>
        </div>

        <div className="car-card-divider"></div>

        <div className="car-card-bottom">
          <div className="car-price">
            <span>Starting from</span>
            <div>
              <strong>₹{car.price.toLocaleString("en-IN")}</strong>
              <small>/ day</small>
            </div>
          </div>

          <button
            className="car-book-button"
            onClick={handleBooking}
          >
            Book Now <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default CarCard;
