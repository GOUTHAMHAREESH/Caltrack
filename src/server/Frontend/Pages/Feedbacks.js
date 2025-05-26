import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import ComplaintsContent from '../components/ComplaintsContent'; // Renamed component
import { CSSTransition } from 'react-transition-group';
import '../Styles/Complaints.css'; // Rename your CSS file accordingly

function Complaints({ username }) {
  const [inProp, setInProp] = useState(false);

  useEffect(() => {
    setInProp(true); // Trigger the animation when the component is mounted
  }, []);

  return (
    <div className='Dbg'>
      <CSSTransition in={inProp} timeout={500} classNames="complaints">
        <ComplaintsContent username={username} />
      </CSSTransition>
    </div>
  );
}

export default Complaints;
