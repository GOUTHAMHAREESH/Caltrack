import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import '../Styles/Reservation.css';

const exerciseCalorieMap = {
  Running: 10,
  Walking: 4,
  Cycling: 8,
  Swimming: 9,
  Yoga: 3,
  Weightlifting: 6,
  Dancing: 7,
  Hiking: 8,
  Skipping: 12,
  Boxing: 13,
  Rowing: 11,
  Pilates: 4,
  Zumba: 9,
};

function ActivityLogger() {
  const [userId, setUserId] = useState(null);
  const [activities, setActivities] = useState([]);
  const [activityName, setActivityName] = useState('');
  const [duration, setDuration] = useState('');
  const [caloriesBurned, setCaloriesBurned] = useState('');
  const [errors, setErrors] = useState({});
  const [editIndex, setEditIndex] = useState(null);
  const [isUserTypingCalories, setIsUserTypingCalories] = useState(false);
  const [loading, setLoading] = useState(false);

  // Initialize userId and fetch activities
  useEffect(() => {
    const id = localStorage.getItem('userId');
    if (id) {
      setUserId(id);
      fetchActivities();
    }
  }, []);

  const fetchActivities = useCallback(async () => {
    if (!userId) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:8082/api/exercise/user/${userId}/history`);
      setActivities(response.data);
    } catch (err) {
      console.error("❌ Failed to load activity data:", err);
      setActivities([]); // Reset to empty array on error
    } finally {
      setLoading(false);
    }
  }, [userId]);

  // Re-fetch activities when component mounts or tab becomes active
  useEffect(() => {
    if (userId) {
      fetchActivities();
    }

    // Add visibility change listener
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && userId) {
        fetchActivities();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userId, fetchActivities]);

  // Auto-calculate calories based on activity and duration
  useEffect(() => {
    const cleanName = activityName.trim();
    const cleanDuration = Number(duration);
    
    if (
      !isUserTypingCalories &&
      cleanName &&
      exerciseCalorieMap[cleanName] &&
      !isNaN(cleanDuration) &&
      cleanDuration > 0
    ) {
      const kcal = Math.round(exerciseCalorieMap[cleanName] * cleanDuration).toString();
      if (caloriesBurned !== kcal) {
        setCaloriesBurned(kcal);
      }
    }
  }, [activityName, duration, isUserTypingCalories, caloriesBurned]);

  const handleIncrement = () => {
    const current = Number(duration) || 0;
    setDuration((current + 1).toString());
    setIsUserTypingCalories(false);
  };

  const handleDecrement = () => {
    const current = Number(duration) || 0;
    setDuration(Math.max(0, current - 1).toString());
    setIsUserTypingCalories(false);
  };

  const validate = () => {
    const errors = {};
    if (!userId) errors.userId = 'Please log in to add activities';
    if (!activityName.trim()) errors.activityName = 'Activity name is required';
    if (!duration || isNaN(duration) || Number(duration) <= 0)
      errors.duration = 'Duration must be a positive number';
    if (!caloriesBurned || isNaN(caloriesBurned) || Number(caloriesBurned) <= 0)
      errors.caloriesBurned = 'Calories burned must be a positive number';
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const cleanName = activityName.trim();
    setLoading(true);

    try {
      if (editIndex === null) {
        // Add new activity
        await axios.post('http://localhost:8082/api/exercise/add', {
          user_id: Number(userId),
          activity_name: cleanName,
          duration: Number(duration),
          calories_burned: Number(caloriesBurned),
        });
        
        // Refresh the activities list
        await fetchActivities();
      } else {
        // Update existing activity (if you implement PUT endpoint)
        const activityId = activities[editIndex].id;
        await axios.put(`http://localhost:8082/api/exercise/${activityId}`, {
          activity_name: cleanName,
          duration: Number(duration),
          calories_burned: Number(caloriesBurned),
        });
        
        // Refresh the activities list
        await fetchActivities();
        setEditIndex(null);
      }

      // Reset form
      setActivityName('');
      setDuration('');
      setCaloriesBurned('');
      setErrors({});
      setIsUserTypingCalories(false);
    } catch (err) {
      console.error('❌ Error adding/updating exercise:', err.response?.data || err.message);
      setErrors({ api: err.response?.data?.message || 'Failed to save exercise' });
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this activity?')) {
      return;
    }

    setLoading(true);
    try {
      await axios.delete(`http://localhost:8082/api/exercise/${id}`);
      // Immediately update local state
      setActivities(activities.filter(activity => activity.id !== id));
      // Then refresh from server
      await fetchActivities();
    } catch (err) {
      console.error('❌ Error deleting activity:', err);
      alert("Failed to delete activity. Please try again.");
      // Refresh activities list to ensure UI is in sync with server
      await fetchActivities();
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (index) => {
    const act = activities[index];
    setActivityName(act.activityName);
    setDuration(act.duration.toString());
    setCaloriesBurned(act.caloriesBurned.toString());
    setEditIndex(index);
    setIsUserTypingCalories(false);
  };

  const handleCancelEdit = () => {
    setEditIndex(null);
    setActivityName('');
    setDuration('');
    setCaloriesBurned('');
    setErrors({});
    setIsUserTypingCalories(false);
  };

  const totalCalories = activities.reduce(
    (sum, act) => sum + (act.caloriesBurned || 0),
    0
  );

  return (
    <div className="res-container loaded">
      <h1 className="pt-5 text-center Res-user-head">Activity Logger</h1>
      <div className="d-flex justify-content-center align-items-center p-5">
        <div className="Regborder p-3 rounded col-md-6">
          {!userId && <p className="text-danger">Please log in to use the activity logger.</p>}
          {errors.api && <p className="text-danger">{errors.api}</p>}
          {loading && <p className="text-info">Loading...</p>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="activityName" className="form-label">Activity Name</label>
              <input
                list="exerciseList"
                type="text"
                id="activityName"
                className={`form-control ${errors.activityName ? 'is-invalid' : ''}`}
                value={activityName}
                onChange={(e) => {
                  setActivityName(e.target.value);
                  setIsUserTypingCalories(false);
                }}
                placeholder="e.g., Running"
                disabled={loading}
              />
              <datalist id="exerciseList">
                {Object.keys(exerciseCalorieMap).map((ex, i) => (
                  <option key={i} value={ex} />
                ))}
              </datalist>
              {errors.activityName && <div className="invalid-feedback">{errors.activityName}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="duration" className="form-label">Duration (minutes)</label>
              <div className="input-group">
                <button 
                  type="button" 
                  className="btn btn-outline-secondary" 
                  onClick={handleDecrement}
                  disabled={loading}
                >
                  −
                </button>
                <input
                  type="text"
                  inputMode="numeric"
                  id="duration"
                  className={`form-control ${errors.duration ? 'is-invalid' : ''}`}
                  value={duration}
                  onChange={(e) => {
                    setDuration(e.target.value);
                    setIsUserTypingCalories(false);
                  }}
                  placeholder="e.g., 30"
                  disabled={loading}
                />
                <button 
                  type="button" 
                  className="btn btn-outline-secondary" 
                  onClick={handleIncrement}
                  disabled={loading}
                >
                  +
                </button>
              </div>
              {errors.duration && <div className="invalid-feedback">{errors.duration}</div>}
            </div>

            <div className="mb-3">
              <label htmlFor="caloriesBurned" className="form-label">Calories Burned</label>
              <input
                type="text"
                inputMode="numeric"
                id="caloriesBurned"
                className={`form-control ${errors.caloriesBurned ? 'is-invalid' : ''}`}
                value={caloriesBurned}
                onChange={(e) => {
                  setCaloriesBurned(e.target.value);
                  setIsUserTypingCalories(true);
                }}
                placeholder="Auto-calculated or enter manually"
                disabled={loading}
              />
              {errors.caloriesBurned && <div className="invalid-feedback">{errors.caloriesBurned}</div>}
            </div>

            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={!userId || loading}
            >
              {loading ? 'Saving...' : (editIndex !== null ? 'Update Activity' : 'Add Activity')}
            </button>

            {editIndex !== null && (
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={handleCancelEdit}
                disabled={loading}
              >
                Cancel
              </button>
            )}
          </form>

          <hr />
          <h3>Logged Activities</h3>
          {loading && activities.length === 0 ? (
            <p>Loading activities...</p>
          ) : activities.length === 0 ? (
            <p>No activities logged yet.</p>
          ) : (
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Duration (min)</th>
                  <th>Calories Burned</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {activities.map((act, idx) => (
                  <tr key={act.id}>
                    <td>{act.activityName}</td>
                    <td>{act.duration}</td>
                    <td>{act.caloriesBurned}</td>
                    <td>
                      <button 
                        className="btn btn-sm btn-warning me-2" 
                        onClick={() => handleEdit(idx)}
                        disabled={loading}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-sm btn-danger" 
                        onClick={() => handleDelete(act.id)}
                        disabled={loading}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <h4>Total Calories Burned: {totalCalories}</h4>
        </div>
      </div>
    </div>
  );
}

export default ActivityLogger;