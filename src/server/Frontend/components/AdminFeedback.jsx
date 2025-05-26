import React, { useEffect, useState } from 'react';
import '../Styles/Admin.css';

function AdminFeedback() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const response = await fetch('http://localhost:8081/api/complaints');
        const data = await response.json();
        if (response.ok) {
          setFeedbacks(data);
        } else {
          setError(data.error || 'Failed to load feedbacks.');
        }
      } catch (error) {
        setError('An error occurred while fetching feedbacks. Please try again later.');
      }
    };

    fetchFeedbacks();
  }, []);

  const deleteFeedback = async (id) => {
    try {
      const response = await fetch(`http://localhost:8081/api/complaints/${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        setFeedbacks(prev => prev.filter(fb => fb.id !== id));
      } else {
        const data = await response.json();
        setError(data.error || 'An error occurred while deleting the feedback.');
      }
    } catch (error) {
      setError('An error occurred while deleting the feedback. Please try again later.');
    }
  };

  return (
    <div className='container-padding'>
      <div className="admin-feedback-container">
        <h1 className="admin-feedback-title pt-5 mt-4">Customer Complaints</h1>
        {error && <p className="error-message">{error}</p>}
        <div className="feedback-list">
          {feedbacks.map(feedback => (
            <div key={feedback.id} className="feedback-item">
              <button 
                className="delete-button" 
                onClick={() => deleteFeedback(feedback.id)}
              >
                &times;
              </button>
              <h2 className="feedback-name">Username: {feedback.username}</h2>
              <p className="feedback-message">
                <strong>Complaint : </strong>{feedback.complaint}<br />
                
              </p>
              {/* If you add a timestamp column like `created_at`, you can show time here */}
              {/* <p className="feedback-date">{new Date(feedback.created_at).toLocaleString()}</p> */}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminFeedback;
