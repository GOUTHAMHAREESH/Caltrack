import React, { useState } from 'react';
import MenuNav from './MenuNav';
import MenuCards from './MenuCards';

function CabPage() {
  const [filters, setFilters] = useState({
    fuelType: '',
    vehicleType: ''
  });

  const handleFilterChange = (newFilter) => {
    console.log('handleFilterChange called with:', JSON.stringify(newFilter, null, 2));
    setFilters(prev => {
      const updatedFilters = { ...prev, ...newFilter };
      console.log('New filters state:', JSON.stringify(updatedFilters, null, 2));
      return updatedFilters;
    });
  };

  return (
    <div>
      <MenuNav onFilterChange={handleFilterChange} />
      <MenuCards key={`${filters.fuelType}-${filters.vehicleType}`} filters={filters} />
    </div>
  );
}

export default CabPage;