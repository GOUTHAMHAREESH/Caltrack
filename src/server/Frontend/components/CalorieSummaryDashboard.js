import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../Styles/About.css'; // Your styles for dashboard

function CalorieSummaryDashboard() {
  const [consumedCalories, setConsumedCalories] = useState(0);
  const [burnedCalories, setBurnedCalories] = useState(0);
  const [netCalories, setNetCalories] = useState(0);
  const [userId, setUserId] = useState(null);

  // Get user ID from localStorage
  useEffect(() => {
    const id = localStorage.getItem('userId');
    if (id) {
      setUserId(id);
    }
  }, []);

  // Fetch calorie data
  const fetchCalorieData = async () => {
    if (!userId) return;

    try {
      const foodResponse = await axios.get(`http://localhost:8082/api/food/${userId}`);
      const foodData = foodResponse.data;

      const exerciseResponse = await axios.get(`http://localhost:8082/api/exercise/user/${userId}/history`);
      const exerciseData = exerciseResponse.data;

      const totalConsumed = foodData.reduce(
        (sum, item) => sum + Number(item.totalCalories || 0),
        0
      );
      const totalBurned = exerciseData.reduce(
        (sum, item) => sum + Number(item.caloriesBurned || 0),
        0
      );

      setConsumedCalories(totalConsumed);
      setBurnedCalories(totalBurned);
      setNetCalories(totalConsumed - totalBurned);
    } catch (error) {
      console.error('Error fetching calorie data:', error);
    }
  };

  // Fetch when userId is available, and set interval
  useEffect(() => {
    if (userId) {
      fetchCalorieData();
      const intervalId = setInterval(fetchCalorieData, 30000); // Refresh every 30 seconds
      return () => clearInterval(intervalId);
    }
  }, [userId]);

  // Refresh when tab becomes active
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && userId) {
        fetchCalorieData();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [userId]);

  const netCalorieColor = netCalories <= 0 ? 'green' : 'red';

  return (
    <div className="container-fluid p-4">
      <h1 className="text-center mb-4">Calorie Summary Dashboard</h1>

      <div className="row justify-content-center">
        <div className="col-md-6 col-12 summary-card p-4 text-center border rounded shadow-sm">
          <h3>Total Calories Consumed</h3>
          <p className="display-4 text-primary">{consumedCalories} kcal</p>
        </div>

        <div className="col-md-6 col-12 summary-card p-4 text-center border rounded shadow-sm mt-4 mt-md-0">
          <h3>Total Calories Burned</h3>
          <p className="display-4 text-success">{burnedCalories} kcal</p>
        </div>
      </div>

      <hr className="my-5" />

      <div className="row justify-content-center">
        <div className="col-md-8 col-12 text-center">
          <h2>Net Calories</h2>
          <p
            className="display-3 font-weight-bold"
            style={{ color: netCalorieColor }}
          >
            {netCalories} kcal
          </p>
          <p>
            {netCalories <= 0
              ? 'Great! You are in a calorie deficit today.'
              : 'You have a calorie surplus today.'}
          </p>
        </div>
      </div>

      {/* Optional: Simple Bar Visualization */}
      <div className="row justify-content-center mt-5">
        <div className="col-md-8 col-12">
          <h4 className="text-center mb-3">Calorie Balance Visualization</h4>
          <div
            className="calorie-bar-container"
            style={{
              height: '40px',
              backgroundColor: '#e0e0e0',
              borderRadius: '20px',
              overflow: 'hidden',
              display: 'flex',
            }}
          >
            <div
              className="calories-consumed-bar"
              style={{
                width: `${Math.min(
                  (consumedCalories / (consumedCalories + burnedCalories || 1)) * 100,
                  100
                )}%`,
                backgroundColor: '#007bff',
                height: '100%',
                transition: 'width 0.5s ease',
              }}
            />
            <div
              className="calories-burned-bar"
              style={{
                width: `${Math.min(
                  (burnedCalories / (consumedCalories + burnedCalories || 1)) * 100,
                  100
                )}%`,
                backgroundColor: '#28a745',
                height: '100%',
                transition: 'width 0.5s ease',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CalorieSummaryDashboard;
