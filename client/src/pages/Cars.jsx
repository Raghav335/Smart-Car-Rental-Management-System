
import { useState } from "react";
import CarCard from "../components/CarCard";

function Cars() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");

  const cars = [
    {
      id: 1,
      name: "Swift Dzire",
      brand: "Maruti Suzuki",
      type: "Sedan",
      price: 1500,
    },
    {
      id: 2,
      name: "Creta",
      brand: "Hyundai",
      type: "SUV",
      price: 2200,
    },
    {
      id: 3,
      name: "Innova Crysta",
      brand: "Toyota",
      type: "MPV",
      price: 3000,
    },
  ];

  const filteredCars = cars.filter((car) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      car.name.toLowerCase().includes(searchText) ||
      car.brand.toLowerCase().includes(searchText);

    const matchesType =
      type === "All" || car.type === type;

    return matchesSearch && matchesType;
  });

  return (
    <main className="cars-page">
      <section className="cars-hero">
        <span className="cars-eyebrow">OUR PREMIUM FLEET</span>

        <h1>
          Find Your <span>Perfect Ride</span>
        </h1>

        <p>
          Explore our collection of comfortable, reliable and
          stylish vehicles. Your next journey starts here.
        </p>
      </section>

      <section className="cars-content">
        <div className="cars-toolbar">
          <div className="cars-toolbar-heading">
            <h2>Available Cars</h2>
            <p>Choose a vehicle that matches your journey.</p>
          </div>

          <div className="car-filters">
            <input
              type="text"
              placeholder="🔍 Search car or brand..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option value="All">All Types</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="MPV">MPV</option>
            </select>
          </div>
        </div>

        <div className="cars-results-info">
          Showing {filteredCars.length} of {cars.length} vehicles
        </div>

        <div className="cars-container">
          {filteredCars.length > 0 ? (
            filteredCars.map((car) => (
              <CarCard key={car.id} car={car} />
            ))
          ) : (
            <div className="cars-empty">
              <div className="empty-icon">🚗</div>
              <h2>No Cars Found</h2>
              <p>
                Try another search or select a different car type.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setType("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default Cars;
