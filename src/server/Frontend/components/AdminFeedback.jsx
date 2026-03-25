import React, { useEffect, useState } from 'react';


function AdminFeedback() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [responses, setResponses] = useState({});

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch('http://localhost:8082/api/bookings');
        const data = await response.json();
        if (response.ok) {
          setBookings(data);

          const initialResponses = {};
          data.forEach(bk => {
            initialResponses[bk.id] = bk.adminResponse || '';
          });
          setResponses(initialResponses);
        } else {
          setError(data.error || 'Failed to load bookings.');
        }
      } catch (error) {
        setError('An error occurred while fetching bookings.');
      }
    };

    fetchBookings();
  }, []);

  const handleResponseChange = (id, value) => {
    setResponses(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const submitResponse = async (id) => {
    const responseText = responses[id] || '';
    try {
      const res = await fetch(`http://localhost:8082/api/bookings/${id}/response`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminResponse: responseText }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || 'Failed to submit response.');
      } else {
        setError('');
        alert('Response submitted successfully.');
      }
    } catch (error) {
      setError('An error occurred while submitting the response.');
    }
  };

  return (
    <div className='container-padding'>
      <div className="admin-feedback-container">
        <h1 className="admin-feedback-title pt-5 mt-4">Customer Bookings & Responses</h1>
        {error && <p className="error-message">{error}</p>}
        <div className="feedback-list">
          {bookings.map(booking => (
            <div key={booking.id} className="feedback-item">
              <h2 className="feedback-name">Username: {booking.username}</h2>
              <p><strong>Cab ID:</strong> {booking.cabId}</p>
              <p><strong>From:</strong> {booking.pickupLocation}</p>
              <p><strong>To:</strong> {booking.dropLocation}</p>
              <p><strong>Date:</strong> {booking.date}</p>
              <p><strong>Status:</strong> {booking.status}</p>

              <label htmlFor={`response-${booking.id}`}><strong>Admin Response:</strong></label>
              <textarea
                id={`response-${booking.id}`}
                value={responses[booking.id] || ''}
                onChange={(e) => handleResponseChange(booking.id, e.target.value)}
                placeholder="Write your response here..."
                rows={3}
                className="response-textarea"
              />
              <button
                className="submit-response-button"
                onClick={() => submitResponse(booking.id)}
              >
                Submit Response
              </button>

              {booking.adminResponse && (
                <p className="existing-response">
                  <strong>Previous Response:</strong> {booking.adminResponse}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminFeedback;
