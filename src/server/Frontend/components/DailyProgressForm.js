import React, { useState } from 'react';
import axios from 'axios';

const DailyProgressForm = ({ userId, onProgressAdded }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0], // today's date
    weight: '',
    calories_consumed: '',
    calories_burned: '',
    water_intake_ml: '',
    notes: '',
    activity_level: '', // Optional - store in notes or separate field later
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`/api/user/${userId}/progress`, formData);
      setFormData({
        date: new Date().toISOString().split('T')[0],
        weight: '',
        calories_consumed: '',
        calories_burned: '',
        water_intake_ml: '',
        notes: '',
        activity_level: '',
      });
      if (onProgressAdded) onProgressAdded();
    } catch (error) {
      console.error('Failed to log progress:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <form onSubmit={handleSubmit} className="progress-form">
      <h3>Log Today's Progress</h3>

      <div className="form-group">
        <label htmlFor="weight">Weight (kg):</label>
        <input
          type="number"
          id="weight"
          name="weight"
          value={formData.weight}
          onChange={handleChange}
          step="0.1"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="calories_consumed">Calories Consumed:</label>
        <input
          type="number"
          id="calories_consumed"
          name="calories_consumed"
          value={formData.calories_consumed}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="calories_burned">Calories Burned:</label>
        <input
          type="number"
          id="calories_burned"
          name="calories_burned"
          value={formData.calories_burned}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="water_intake_ml">Water Intake (ml):</label>
        <input
          type="number"
          id="water_intake_ml"
          name="water_intake_ml"
          value={formData.water_intake_ml}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="activity_level">Activity Level:</label>
        <select
          id="activity_level"
          name="activity_level"
          value={formData.activity_level}
          onChange={handleChange}
        >
          <option value="">Select Level</option>
          <option value="sedentary">Sedentary</option>
          <option value="light">Light Activity</option>
          <option value="moderate">Moderate Activity</option>
          <option value="high">High Activity</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="notes">Notes:</label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
        />
      </div>

      <button type="submit">Log Progress</button>
    </form>
  );
};

export default DailyProgressForm;
