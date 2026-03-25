import React, { useState, useEffect, useCallback, Component, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import axios from 'axios';

const API_URL = 'http://localhost:8082/api/admin/system-stats';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

class DashboardErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Dashboard Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="admin-dashboard p-4">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Unexpected Error</h4>
            <p>Something went wrong with the dashboard. Please refresh the page or contact support if the issue persists.</p>
            <hr />
            <div className="d-flex justify-content-end">
              <button 
                className="btn btn-outline-danger" 
                onClick={() => window.location.reload()}
              >
                Refresh Page
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

const PopularFoodsChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="food_name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="count" fill="#8884d8" />
    </BarChart>
  </ResponsiveContainer>
);

const PopularExercisesChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="activity_name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="count" fill="#82ca9d" />
    </BarChart>
  </ResponsiveContainer>
);

const DailyActivityChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={data}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="users" stroke="#8884d8" name="Active Users" />
      <Line type="monotone" dataKey="entries" stroke="#82ca9d" name="Total Entries" />
    </LineChart>
  </ResponsiveContainer>
);

const CalorieDistributionChart = ({ data }) => (
  <ResponsiveContainer width="100%" height={300}>
    <PieChart>
      <Pie
        data={data}
        dataKey="count"
        nameKey="range"
        cx="50%"
        cy="50%"
        outerRadius={100}
        fill="#8884d8"
        label
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  </ResponsiveContainer>
);

function AdminDashboard() {
  return (
    <DashboardErrorBoundary>
      <AdminDashboardContent />
    </DashboardErrorBoundary>
  );
}

function AdminDashboardContent() {
  const defaultStats = {
    totalUsers: 0,
    totalFoodEntries: 0,
    totalExerciseEntries: 0,
    totalCaloriesConsumed: 0,
    totalCaloriesBurned: 0,
    avgCaloriesPerUser: 0,
    activeUsersToday: 0
  };

  const validateStats = (stats) => {
    return Object.keys(defaultStats).reduce((acc, key) => {
      acc[key] = typeof stats?.[key] === 'number' ? stats[key] : defaultStats[key];
      return acc;
    }, {...defaultStats});
  };

  const [systemStats, setSystemStats] = useState(defaultStats);
  const [popularFoods, setPopularFoods] = useState([]);
  const [popularExercises, setPopularExercises] = useState([]);
  const [dailyActivity, setDailyActivity] = useState([]);
  const [calorieDistribution, setCalorieDistribution] = useState([]);
  const [selectedTimeRange, setSelectedTimeRange] = useState('7days');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDataWithRetry = useCallback(async (retryCount = 0) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await axios.get(API_URL, {
        params: { timeRange: selectedTimeRange },
        timeout: 5000
      });
      
      const { systemStats: stats, popularFoods: foods = [], popularExercises: exercises = [], dailyActivity: activity = [], calorieDistribution: distribution = [] } = response.data;
      
      setSystemStats(validateStats(stats));
      setPopularFoods(Array.isArray(foods) ? foods : []);
      setPopularExercises(Array.isArray(exercises) ? exercises : []);
      setDailyActivity(Array.isArray(activity) ? activity : []);
      setCalorieDistribution(Array.isArray(distribution) ? distribution : []);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      
      if (retryCount < MAX_RETRIES && (err.code === 'ECONNABORTED' || err.response?.status === 500)) {
        setTimeout(() => {
          fetchDataWithRetry(retryCount + 1);
        }, RETRY_DELAY * (retryCount + 1));
        return;
      }
      
      setError(
        `Failed to fetch dashboard data. ${retryCount > 0 ? `Attempted ${retryCount} retries. ` : ''}${err.response?.status === 500 ? 'Server error. ' : ''}Please try again later.`
      );
      setLoading(false);
    }
  }, [selectedTimeRange]);

  useEffect(() => {
    fetchDataWithRetry();
  }, [fetchDataWithRetry]);

  if (loading) {
    return (
      <div className="admin-dashboard d-flex justify-content-center align-items-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-dashboard p-4">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Dashboard Error</h4>
          <p>{error}</p>
          <hr />
          <div className="d-flex justify-content-end">
            <button 
              className="btn btn-outline-danger" 
              onClick={() => fetchDataWithRetry()}
              disabled={loading}
            >
              {loading ? 'Retrying...' : 'Try Again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="text-center mb-4">🎯 Admin Dashboard</h1>
          <div className="d-flex justify-content-end mb-3">
            <select 
              className="form-select w-auto" 
              value={selectedTimeRange} 
              onChange={(e) => setSelectedTimeRange(e.target.value)}
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
            </select>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="stat-card">
            <h3>{systemStats.totalUsers}</h3>
            <p>Total Users</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card">
            <h3>{systemStats.activeUsersToday}</h3>
            <p>Active Users Today</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card">
            <h3>{systemStats.totalFoodEntries}</h3>
            <p>Food Entries</p>
          </div>
        </div>
        <div className="col-md-3">
          <div className="stat-card">
            <h3>{systemStats.totalExerciseEntries}</h3>
            <p>Exercise Entries</p>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-md-6">
          <div className="chart-card">
            <h4>Popular Foods</h4>
            <PopularFoodsChart data={popularFoods} />
          </div>
        </div>
        <div className="col-md-6">
          <div className="chart-card">
            <h4>Popular Exercises</h4>
            <PopularExercisesChart data={popularExercises} />
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <div className="chart-card">
            <h4>Daily Activity</h4>
            <DailyActivityChart data={dailyActivity} />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 offset-md-3">
          <div className="chart-card">
            <h4>Calorie Distribution</h4>
            <CalorieDistributionChart data={calorieDistribution} />
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12 text-center">
          <button 
            className="btn btn-info me-2" 
            onClick={() => fetchDataWithRetry()}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Refreshing...
              </>
            ) : (
              <>🔄 Refresh Data</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;