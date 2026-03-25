import React, { useState, useEffect, useRef } from 'react';
import MenuCards from '../components/FoodLogger';
import '../Styles/main.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { CSSTransition } from 'react-transition-group';
import '../Styles/Menu.css';

function Menu({ navbar }) {
  const [inProp, setInProp] = useState(false);
  const [filters, setFilters] = useState({
    fuelType: '',
    vehicleType: ''
  });

  const nodeRef = useRef(null); // 👈 Step 1: Create ref

  useEffect(() => {
    setInProp(true); // Trigger animation
  }, []);

  const handleFilterChange = (newFilter) => {
    setFilters(prev => ({ ...prev, ...newFilter }));
  };

  return (
    <div className="back">
      <div>
        <div>
          <CSSTransition
            in={inProp}
            timeout={500}
            classNames="menu-cards"
            nodeRef={nodeRef} // 👈 Step 2: Pass nodeRef
          >
            <div ref={nodeRef}> {/* 👈 Step 3: Wrap child in div with ref */}
              <MenuCards
                key={`${filters.fuelType}-${filters.vehicleType}`}
                filters={filters}
              />
            </div>
          </CSSTransition>
        </div>
      </div>
    </div>
  );
}

export default Menu;
