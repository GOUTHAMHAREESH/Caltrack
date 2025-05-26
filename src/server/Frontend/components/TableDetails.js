import React from 'react';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/Reservation.css';

function TableDetails({
  status,
  handleSubmit,
  phone,
  setPhone,
  errors,
  username,
  availableCabs,
  selectedCab,
  setSelectedCab,
  destination,
  setDestination,
  bookingLoading
}) {
  // Get selected cab object for displaying fuel type
  const selectedCabObj = availableCabs.find(cab => cab.cabId === selectedCab);

  return (
    <form
      style={{ border: '1px solid black', padding: '60px', borderRadius: '10px' }}
      onSubmit={handleSubmit}
    >
      <div className='row res-row'>
        <div className='col-md-6 p-3'>
          <input
            type='text'
            name='name'
            value={username}
            readOnly
            className='nameInput'
            placeholder='Your Name'
          />
        </div>
        <div className='col-md-6 p-3'>
          <input
            type='text'
            name='phone'
            onChange={(e) => setPhone(e.target.value)}
            value={phone}
            placeholder='Enter your Phone Number'
            className={`nameInput ${errors.phone ? 'is-invalid' : ''}`}
            disabled={bookingLoading}
          />
          {errors.phone && <span className="text-danger">{errors.phone}</span>}
        </div>
      </div>

      <div className='row res-row'>
        <div className='col-md-6 p-3'>
          <select
            value={selectedCab}
            onChange={(e) => setSelectedCab(e.target.value)}
            className={`nameInput ${errors.selectedCab ? 'is-invalid' : ''}`}
            disabled={bookingLoading}
          >
            <option value="">Select cab</option>
            {availableCabs.length > 0 ? (
              availableCabs.map(cab => (
                <option key={cab.cabId} value={cab.cabId}>
                  {cab.model} - {cab.vehicleType} - {cab.fuelType} - ₹{cab.pricePerKm}/km
                </option>
              ))
            ) : (
              <option disabled>No cabs available</option>
            )}
          </select>
          {errors.selectedCab && <span className="text-danger">{errors.selectedCab}</span>}

          {/* Display selected cab's fuel type below the dropdown */}
          {selectedCab && selectedCabObj && (
            <div className='mt-2'>
              <strong>Fuel Type:</strong> {selectedCabObj.fuelType}
            </div>
          )}
        </div>

        <div className='col-md-6 p-3'>
          <input
            type='text'
            name='destination'
            onChange={(e) => setDestination(e.target.value)}
            value={destination}
            placeholder='Enter your Destination'
            className={`nameInput ${errors.destination ? 'is-invalid' : ''}`}
            disabled={bookingLoading}
          />
          {errors.destination && <span className="text-danger">{errors.destination}</span>}
        </div>
      </div>

      <Button type='submit' className='book-cab-button' variant='dark' disabled={bookingLoading}>
        {bookingLoading ? 'Booking...' : 'Book Cab'}
      </Button>

      <div className='pt-4'>
        {status?.type === 'success' && <p className="text-success">Your cab booking was successful!</p>}
        {status?.type === 'error' && <p className="text-danger">{status.message}</p>}
      </div>
    </form>
  );
}

export default TableDetails;
