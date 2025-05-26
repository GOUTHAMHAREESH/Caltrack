import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Styles/Admin.css';

const Bookings = () => {
  const [acceptedBookings, setAcceptedBookings] = useState([]);
  const [pendingBookings, setPendingBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:8081/bookings');
      const accepted = response.data.filter(booking => booking.status === 'accepted');
      const pending = response.data.filter(
        booking => booking.status === 'pending' || booking.status === 'declined'
      );
      setAcceptedBookings(accepted);
      setPendingBookings(pending);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const handleAccept = async (id) => {
    try {
      await axios.put(`http://localhost:8081/bookings/${id}`, { status: 'accepted' });
      const acceptedBooking = pendingBookings.find(b => b.id === id);
      setPendingBookings(prev => prev.filter(b => b.id !== id));
      setAcceptedBookings(prev => [...prev, { ...acceptedBooking, status: 'accepted' }]);
    } catch (error) {
      console.error('Error accepting booking:', error);
    }
  };

  const handleDecline = async (id) => {
    try {
      await axios.put(`http://localhost:8081/bookings/${id}`, { status: 'declined' });
      fetchBookings();
    } catch (error) {
      console.error('Error declining booking:', error);
    }
  };

  const handleRemove = async (id) => {
    try {
      // ✅ FIXED DELETE ENDPOINT
      await axios.delete(`http://localhost:8081/api/bookings/${id}`);
      setAcceptedBookings(prev => prev.filter(b => b.id !== id));
      setPendingBookings(prev => prev.filter(b => b.id !== id));
    } catch (error) {
      console.error('Error removing booking:', error);
    }
  };

  const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });

  const formatTime = (time) =>
    new Date(`1970-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

  return (
    <div className="container">
      <div className="box">
        <h2 className="reservation-heading">Accepted Bookings</h2>
        <table className="reservation-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Destination</th>
              <th>Pickup Date</th>
              <th>Pickup Time</th>
              <th>Cab ID</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {acceptedBookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.username}</td>
                <td>{booking.phone}</td>
                <td>{booking.destination}</td>
                <td>{formatDate(booking.date)}</td>
                <td>{formatTime(booking.time)}</td>
                <td>{booking.cabId}</td>
                <td>Accepted</td>
                <td>
                  <button className="button remove" onClick={() => handleRemove(booking.id)}>
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="box">
        <h2 className="reservation-heading">Pending Bookings</h2>
        <table className="reservation-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer Name</th>
              <th>Phone</th>
              <th>Destination</th>
              <th>Pickup Date</th>
              <th>Pickup Time</th>
              <th>Cab ID</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pendingBookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.username}</td>
                <td>{booking.phone}</td>
                <td>{booking.destination}</td>
                <td>{formatDate(booking.date)}</td>
                <td>{formatTime(booking.time)}</td>
                <td>{booking.cabId}</td>
                <td>{booking.status}</td>
                <td>
                  {booking.status === 'pending' ? (
                    <>
                      <button className="button accept" onClick={() => handleAccept(booking.id)}>
                        Accept
                      </button>
                      <button className="button decline" onClick={() => handleDecline(booking.id)}>
                        Decline
                      </button>
                    </>
                  ) : (
                    <button className="button remove" onClick={() => handleRemove(booking.id)}>
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;
