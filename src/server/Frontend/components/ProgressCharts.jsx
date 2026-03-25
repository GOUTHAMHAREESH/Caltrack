import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';

const ProgressCharts = ({ data }) => {
  // Convert date to short format
  const formattedData = data.map(entry => ({
    ...entry,
    date: new Date(entry.date).toLocaleDateString(),
  }));

  return (
    <div className="charts-container">
      <h3>📉 Weight Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis unit="kg" />
          <Tooltip />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" name="Weight" />
        </LineChart>
      </ResponsiveContainer>

      <h3 className="mt-4">🔥 Calorie & Water Progress</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={formattedData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="calories_consumed" fill="#82ca9d" name="Calories In" />
          <Bar dataKey="calories_burned" fill="#ff8042" name="Calories Out" />
          <Bar dataKey="water_intake_ml" fill="#4aa5f0" name="Water (ml)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressCharts;
