import React, { useState } from 'react';
import '../Styles/Complaints.css';

function ComplaintsContent({ username }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const complaint = {
      username, // Replace with selected cab ID if dynamic
      complaint: message,
    };

    try {
      const response = await fetch('http://localhost:8081/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(complaint),
      });

      const data = await response.json();
      if (response.ok) {
        setSuccess(data.message || 'Complaint submitted successfully.');
        setMessage('');
      } else {
        setError(data.error || 'Submission failed');
      }
    } catch (error) {
      setError('An error occurred. Please try again later.');
    }
  };

  return (
    <div className="complaints-container">
      <h1 className="complaints-title">Submit a Complaint</h1>
      <form className="complaints-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              className="form-input"
              value={username}
              readOnly
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="message">Complaint:</label>
            <textarea
              id="message"
              placeholder="Enter your complaint"
              className="form-textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
        </div>
        {error && <p className="error-message">{error}</p>}
        {success && <p className="success-message">{success}</p>}
        <button type="submit" className="submit-button">Submit</button>
      </form>
    </div>
  );
}

export default ComplaintsContent;
