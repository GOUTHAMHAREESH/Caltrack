import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Styles/UserDashboard.css';

function UserDashboard({ username }) {
  const [reservations, setReservations] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (username) {
      axios.get(`http://localhost:8081/bookings/${username}`)
        .then(response => {
          setReservations(response.data);
        })
        .catch(error => {
          console.error('Error fetching reservations:', error);
        });
    }
  }, [username]);

  const handleRemove = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmDelete) return;

    axios.delete(`http://localhost:8081/api/bookings/${id}`)
 // ✅ Changed from /data/ to /bookings/
      .then(() => {
        setReservations(prev => prev.filter(reservation => reservation.id !== id));
        setMessage("Booking cancelled successfully.");
        setTimeout(() => setMessage(''), 3000);
      })
      .catch(error => {
        console.error('Error removing reservation:', error);
        setMessage("Failed to cancel booking.");
        setTimeout(() => setMessage(''), 3000);
      });
  };

  return (
    <div className="user-dashboard">
      {message && <p className="status-message">{message}</p>}

      {reservations.length > 0 ? (
        <>
          <h1 className='text-center'>Your Bookings</h1>
          <div className="reservation-list">
            {reservations.map(reservation => {
              const bookingDate = new Date(reservation.date);
              const formattedBooking = isNaN(bookingDate)
                ? 'Invalid Date'
                : bookingDate.toLocaleString();

              return (
                <div key={reservation.id} className="reservation-card">
                  <button
                    className="remove-button"
                    onClick={() => handleRemove(reservation.id)}
                    title="Cancel Booking"
                  >
                    &times;
                  </button>

                  <div className="reservation-details">
                    <p><strong>Cab ID:</strong> {reservation.cabId}</p>
                    <p><strong>Date:</strong> {new Date(reservation.date).toLocaleDateString()}</p>
                    <p><strong>Time:</strong> {reservation.time}</p>
                    <p><strong>Drop:</strong> {reservation.destination || reservation.dropLocation}</p>

                    {reservation.status === 'accepted' && (
                      <p className="confirmed-badge">Confirmed</p>
                    )}
                    {reservation.status === 'pending' && (
                      <p className="pending-badge">Pending</p>
                    )}
                    {reservation.status === 'declined' && (
                      <p className="declined-badge">Declined</p>
                    )}
                  </div>

                  <div className="reservation-timestamp">
                    <small>Booked for: {formattedBooking}</small>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        <p className="no-reservations-message">You have no current reservations.</p>
      )}
    </div>
  );
}

export default UserDashboard;
