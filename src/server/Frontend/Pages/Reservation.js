// Reservation.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { TransitionGroup, CSSTransition } from 'react-transition-group';
import ResButtons from '../components/ResButtons';
import TableSearch from '../components/TableSearch';
import TableDetails from '../components/TableDetails';
import BookingSuccess from '../components/TableSuccess';
import '../Styles/Reservation.css';

function Reservation({ isLoggedIn, username }) {
  const [step, setStep] = useState('Search');

  const [formattedDate, setFormattedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabType, setCabType] = useState('');
  const [name,] = useState(username || '');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [req, setReq] = useState('');

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(undefined);
  const [, setMessage] = useState('');

  const [availableCabs, setAvailableCabs] = useState([]);
  const [availableCabsCount, setAvailableCabsCount] = useState(0);
  const [selectedCab, setSelectedCab] = useState('');
  const [availabilityMessage, setAvailabilityMessage] = useState('');
  const [availabilityLoading, setAvailabilityLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [fuelType, setFuelType] = useState('');

  const [loaded, setLoaded] = useState(false);
  const debounceTimer = useRef(null);

  const formatTimeTo24Hour = (time) => {
    if (!time) return time;
    const [timePart, period] = time.replace('+', ' ').split(' ');
    let [hours, minutes] = timePart.split(':').map(Number);
    if (period?.includes('PM') && hours !== 12) hours += 12;
    if (period?.includes('AM') && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
  };

  // Fetch available cabs list when search criteria change
  useEffect(() => {
    if (formattedDate && selectedTime && passengers && cabType) {
      const time = formatTimeTo24Hour(selectedTime);
      axios.get('http://localhost:8081/cabs/availability', {
        params: { date: formattedDate, time, passengers, cabType }
      })
        .then(res => {
          setAvailableCabs(res.data.cabs || []);
        })
        .catch(err => {
          console.error('Cab fetch error:', err.response?.data || err.message);
          setAvailableCabs([]);
        });
    } else {
      setAvailableCabs([]);
    }
  }, [formattedDate, selectedTime, passengers, cabType]);

  // Reset status and message on step change
  useEffect(() => {
    setStatus(undefined);
    setMessage('');
  }, [step]);

  // Clear availability message and counts when criteria incomplete
  useEffect(() => {
    if (!(formattedDate && selectedTime && passengers && cabType)) {
      setAvailabilityMessage('');
      setAvailableCabsCount(0);
      clearTimeout(debounceTimer.current);
      setAvailabilityLoading(false);
    }
  }, [formattedDate, selectedTime, passengers, cabType]);

  // Debounced availability count check
  useEffect(() => {
    if (formattedDate && selectedTime && passengers && cabType) {
      setAvailabilityLoading(true);
      clearTimeout(debounceTimer.current);
      debounceTimer.current = setTimeout(() => {
        const time = formatTimeTo24Hour(selectedTime);
        axios.get('http://localhost:8081/cabs/availability', {
          params: { date: formattedDate, time, passengers, cabType }
        })
          .then(response => {
            const count = response.data.availableCabs;
            setAvailableCabsCount(count);
            setAvailabilityMessage(count > 0
              ? `Cabs available: ${count}`
              : 'No cabs available for selected criteria.');
            setAvailabilityLoading(false);
          })
          .catch(err => {
            console.error('Availability check failed:', err.message);
            setAvailabilityMessage('Error checking availability.');
            setAvailabilityLoading(false);
          });
      }, 500);
    }
  }, [formattedDate, selectedTime, passengers, cabType]);

  // Loaded state for animation or styling
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Form submit for booking
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = {};
    if (!/^\d{10}$/.test(phone)) validationErrors.phone = 'Phone number must be 10 digits';
    if (!selectedCab) validationErrors.selectedCab = 'Please select a cab';
    if (!destination.trim()) validationErrors.destination = 'Destination required';
    if (!name || name.length > 25) validationErrors.username = 'Valid username required (max 25 chars)';
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setBookingLoading(true);
      const payload = {
        cabId: selectedCab,
        formattedDate,
        selectedTime: formatTimeTo24Hour(selectedTime),
        username: name,
        phone,
        destination
      };

      axios.post('http://localhost:8081/book', payload)
        .then(res => {
          setStatus({ type: 'success' });
          setStep('Success');
          setMessage(`Booking successful! Booking ID: ${res.data.bookingId}`);
          setBookingLoading(false);
        })
        .catch(err => {
          const errorMsg = err.response?.data?.error || 'Booking failed, try again.';
          setStatus({ type: 'error', message: errorMsg });
          setMessage(errorMsg);
          setBookingLoading(false);
        });
    }
  };

  // Filter cabs by fuel type if set
  const filteredCabs = fuelType 
    ? availableCabs.filter(cab => cab.fuelType === fuelType) 
    : availableCabs;

  return (
    <div className={`res-container ${loaded ? 'loaded' : ''}`}>
      <h1 className='pt-5 text-center Res-user-head'>Cab Reservations</h1>
      <div className='d-flex justify-content-center align-items-center p-5'>
        <div className='Regborder p-3 rounded col-md-10'>
          {isLoggedIn ? (
            <>
              <ResButtons step={step} setStep={setStep} setStatus={setStatus} />
              <TransitionGroup>
                <CSSTransition key={step} timeout={500} classNames="slide">
                  <div>
                    {step === 'Success' ? (
                      <BookingSuccess />
                    ) : (
                      <>
                        {(step === 'Search' || step === 'Table') ? (
                          <TableSearch
                            setStep={setStep}
                            setFormattedDate={setFormattedDate}
                            selectedTime={selectedTime}
                            setSelectedTime={setSelectedTime}
                            passengers={passengers}
                            setPassengers={setPassengers}
                            cabType={cabType}
                            setCabType={setCabType}
                            setStatus={setStatus}
                            formattedDate={formattedDate}
                            availableCabsCount={availableCabsCount}
                            setAvailableCabsCount={setAvailableCabsCount}
                            availabilityLoading={availabilityLoading}
                            fuelType={fuelType}
                            setFuelType={setFuelType}
                          />
                        ) : step === 'Details' ? (
                          <TableDetails
                            status={status}
                            handleSubmit={handleSubmit}
                            phone={phone}
                            setPhone={setPhone}
                            req={req}
                            setReq={setReq}
                            errors={errors}
                            username={name}
                            availableCabs={filteredCabs}
                            selectedCab={selectedCab}
                            setSelectedCab={setSelectedCab}
                            destination={destination}
                            setDestination={setDestination}
                            bookingLoading={bookingLoading}
                          />
                        ) : null}
                        {availabilityMessage && (
                          <div className={`text-center mt-3 ${availableCabsCount > 0 ? 'text-success' : 'text-danger'}`}>
                            {availabilityMessage}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </CSSTransition>
              </TransitionGroup>
            </>
          ) : (
            <div className="text-center login-prompt">
              <p>Please log in to make a booking.</p>
              <Link to="/Login"><button type="button" className="login">Login</button></Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reservation;
