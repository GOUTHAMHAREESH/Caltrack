import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';
import SelectDatePicker from './datePicker';
import TimePicker from './Timepicker';
import '../Styles/Reservation.css';

function TableSearch({
  setStep,
  setFormattedDate,
  selectedTime,
  setSelectedTime,
  passengers,
  setPassengers,
  cabType,
  setCabType,
  fuelType,
  setFuelType,
  setStatus,
  formattedDate,
  availableCabsCount,
  setAvailableCabsCount,
  availabilityLoading
}) {
  const [message, setMessage] = useState('');
  const [checkPassengers, setCheckPassengers] = useState(passengers || 1);

  const formatTimeTo24Hour = (time) => {
    if (!time) return time;
    const cleanTime = time.replace('+', ' ');
    const [timePart, period] = cleanTime.split(' ');
    if (!period) return time; // Already in 24-hour format
    let [hours, minutes] = timePart.split(':').map(Number);
    if (period.includes('PM') && hours !== 12) hours += 12;
    if (period.includes('AM') && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
  };

  const fetchAvailability = () => {
    if (!formattedDate || !selectedTime || !passengers || !cabType || !fuelType) {
      setAvailableCabsCount(0);
      setMessage('Please select date, time, passengers, cab type, and fuel type.');
      return;
    }
    const formattedTime = formatTimeTo24Hour(selectedTime);
    console.log('Sending request:', { date: formattedDate, time: formattedTime, passengers, cabType, fuelType });
    axios.get('http://localhost:8081/cabs/availability', {
      params: { date: formattedDate, time: formattedTime, passengers, cabType, fuelType }
    })
      .then((response) => {
        const { availableCabs } = response.data;
        console.log('Received response:', response.data);
        setAvailableCabsCount(availableCabs || 0);
        setMessage(
          availableCabs > 0
            ? `Cabs available: ${availableCabs}`
            : 'No cabs available for selected criteria.'
        );
      })
      .catch((error) => {
        console.error('Error fetching cab availability:', error.response?.data || error.message);
        setAvailableCabsCount(0);
        setMessage('Error fetching cab availability. Please try again.');
      });
  };

  useEffect(() => {
    fetchAvailability();
  }, [formattedDate, selectedTime, passengers, cabType, fuelType]);

  const handlePassengersChange = (event) => {
    const selectedPassengers = Number(event.target.value);
    setCheckPassengers(selectedPassengers);
    setPassengers(selectedPassengers);
  };

  const handleCabTypeChange = (event) => {
    setCabType(event.target.value);
  };

  const handleFuelTypeChange = (event) => {
    setFuelType(event.target.value);
  };

  const nextStep = () => {
    if (availableCabsCount > 0) {
      setStep('Details');
      setMessage('');
      setStatus(undefined);
    } else {
      const errorMsg = 'Sorry, no cabs available for the selected number of passengers and cab type.';
      setStatus({ type: 'error', message: errorMsg });
      setMessage(errorMsg);
    }
  };

  return (
    <Form style={{ border: '1px solid black', padding: '60px', borderRadius: '10px' }}>
      <br />
      <Row className='res-row'>
        <Col className='Reserve-cols'>
          <label className='pb-3 px-2'>Number of Passengers (required):</label>
          <select className='Num-Input' value={checkPassengers} onChange={handlePassengersChange}>
            {Array.from({ length: 10 }, (_, i) => i + 1).map((number) => (
              <option key={number} value={number}>
                {number} {number === 1 ? 'Passenger' : 'Passengers'}
              </option>
            ))}
          </select>
        </Col>
        <Col className='Reserve-cols'>
          <label className='pb-3 px-2'>Select Cab Type (required):</label>
          <select className='Num-Input' value={cabType} onChange={handleCabTypeChange}>
            <option value="" disabled>Select Cab Type</option>
            <option value="Sedan">Sedan</option>
            <option value="SUV">SUV</option>
            <option value="Luxury">Luxury</option>
            <option value="Hatchback">Hatchback</option>
          </select>
        </Col>
        <Col className='Reserve-cols'>
          <label className='pb-3 px-2'>Select Fuel Type (required):</label>
          <select className='Num-Input' value={fuelType} onChange={handleFuelTypeChange}>
            <option value="" disabled>Select Fuel Type</option>
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Electric">Electric</option>
          </select>
        </Col>
        <Col className='Reserve-cols'>
          <label className='pb-3 px-2'>Select Date (required):</label>
          <SelectDatePicker setFormattedDate={setFormattedDate} />
        </Col>
        <Col className='Reserve-cols'>
          <label className='pb-3 px-2'>Select Time (required):</label>
          <TimePicker
            selectedTime={selectedTime}
            setSelectedTime={setSelectedTime}
            formattedDate={formattedDate}
          />
        </Col>
      </Row>
      <Row className='res-row'>
        <div className='pt-5'>
          <Button onClick={nextStep} type="button" className="choose-cab-button" variant="dark" disabled={availabilityLoading}>
            Next
          </Button>
        </div>
      </Row>
      {message && (
        <Row className='res-row'>
          <div className={`text-center mt-3 ${availableCabsCount > 0 ? 'text-success' : 'text-danger'}`}>
            {message}
          </div>
        </Row>
      )}
      {availableCabsCount !== undefined && !message.includes('Please select') && (
        <Row className='res-row'>
          <div className="text-center mt-3">
            {availableCabsCount === 0
              ? 'Sorry, no cabs available at the moment.'
              : `Cabs available: ${availableCabsCount}`}
          </div>
        </Row>
      )}
    </Form>
  );
}

export default TableSearch;
