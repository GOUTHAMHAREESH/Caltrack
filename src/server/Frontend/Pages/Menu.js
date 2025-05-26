import React, { useState, useEffect } from 'react';
import MenuCards from '../components/MenuCards';
import '../Styles/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import MenuNav from '../components/MenuNav';
import { CSSTransition } from 'react-transition-group';
import '../Styles/Menu.css';

function Menu({ navbar }) {
  const [inProp, setInProp] = useState(false);
  const [filters, setFilters] = useState({
    fuelType: '',
    vehicleType: ''
  });

  useEffect(() => {
    setInProp(true); // Trigger the animation when the component is mounted
  }, []);

  const handleFilterChange = (newFilter) => {
    console.log('Menu.jsx: handleFilterChange called with:', JSON.stringify(newFilter, null, 2));
    setFilters(prev => {
      const updatedFilters = { ...prev, ...newFilter };
      console.log('Menu.jsx: New filters state:', JSON.stringify(updatedFilters, null, 2));
      return updatedFilters;
    });
  };

  return (
    <div className="back">
      <div>
        <MenuNav onFilterChange={handleFilterChange} navbar={navbar} />
        <div>
          <CSSTransition in={inProp} timeout={500} classNames="menu-cards">
            <MenuCards key={`${filters.fuelType}-${filters.vehicleType}`} filters={filters} />
          </CSSTransition>
        </div>
      </div>
    </div>
  );
}

export default Menu;