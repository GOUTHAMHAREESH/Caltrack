import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProgressCharts from '../components/ProgressCharts';
import '../Styles/HealthGoals.css'; // optional for better layout

const HealthGoalsPage = () => {
  const [goals, setGoals] = useState([]);
  const [progress, setProgress] = useState([]);
  const [filteredProgress, setFilteredProgress] = useState([]);
  const [filterDays, setFilterDays] = useState(7);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filterByDays = (entries, days) => {
    const now = new Date();
    return entries.filter(entry => {
      const entryDate = new Date(entry.date);
      return now - entryDate <= days * 24 * 60 * 60 * 1000;
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) {
          setError('Please log in to view your health goals.');
          setLoading(false);
          return;
        }

        const [goalsRes, progressRes] = await Promise.all([
          axios.get(`http://localhost:8082/api/health-goals/user/${userId}`),
          axios.get(`http://localhost:8082/api/daily-progress/user/${userId}`)
        ]);

        setGoals(goalsRes.data);
        setProgress(progressRes.data);
        setFilteredProgress(filterByDays(progressRes.data, filterDays));
      } catch (err) {
        console.error('Error:', err);
        setError('Failed to fetch data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    setFilteredProgress(filterByDays(progress, filterDays));
  }, [filterDays, progress]);

  if (loading) return <div className="loading-screen">Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="health-goals-page">
      <h1>Your Health Goals & Progress</h1>

      <section className="goal-section">
        <h2>Goals</h2>
        <div className="goal-cards">
          {goals.length === 0 ? (
            <p>No goals set yet.</p>
          ) : (
            goals.map(goal => (
              <div key={goal.id} className="goal-card">
                <h3>{goal.goal_type.replace('_', ' ')}</h3>
                <p><strong>Target:</strong> {goal.target_value}</p>
                <p><strong>Start:</strong> {new Date(goal.start_date).toLocaleDateString()}</p>
                <p><strong>Deadline:</strong> {new Date(goal.target_date).toLocaleDateString()}</p>
                <p><strong>Status:</strong> {goal.status}</p>
              </div>
            ))
          )}
        </div>
      </section>

      <section className="filter-section">
        <label>Show progress for: </label>
        <select value={filterDays} onChange={e => setFilterDays(Number(e.target.value))}>
          <option value={7}>Last 7 days</option>
          <option value={14}>Last 14 days</option>
          <option value={30}>Last 30 days</option>
        </select>
      </section>

      <section className="charts-section">
        {filteredProgress.length === 0 ? (
          <p>No progress data for selected range.</p>
        ) : (
          <ProgressCharts data={filteredProgress} />
        )}
      </section>
    </div>
  );
};

export default HealthGoalsPage;
