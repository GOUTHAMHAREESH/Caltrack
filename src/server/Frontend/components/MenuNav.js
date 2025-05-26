import React from 'react';
import './MenuNav.css';

function MenuNav({ onFilterChange }) {
  const handleFuelChange = (e) => {
    const value = e.target.value;
    console.log('MenuNav.js: Fuel filter changed:', value);
    if (typeof onFilterChange === 'function') {
      onFilterChange({ fuelType: value });
    }
  };

  const handleVehicleTypeChange = (e) => {
    const value = e.target.value;
    console.log('MenuNav.js: Vehicle type filter changed:', value);
    if (typeof onFilterChange === 'function') {
      onFilterChange({ vehicleType: value });
    }
  };

  return (
    <div className="menu-nav">
      <div className="container">
        <form className="filter-form d-flex flex-row align-items-center gap-4">
          <div className="filter-group">
            <label htmlFor="fuelType" className="filter-label">
              <i className="bi bi-fuel-pump me-2"></i>Fuel Type
            </label>
            <select
              id="fuelType"
              onChange={handleFuelChange}
              className="form-select filter-select"
            >
              <option value="">All Fuel Types</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Electric">Electric</option>
              <option value="CNG">CNG</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="vehicleType" className="filter-label">
              <i className="bi bi-car-front me-2"></i>Vehicle Type
            </label>
            <select
              id="vehicleType"
              onChange={handleVehicleTypeChange}
              className="form-select filter-select"
            >
              <option value="">All Vehicle Types</option>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MenuNav;