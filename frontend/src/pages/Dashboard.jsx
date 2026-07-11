// src/pages/Dashboard.jsx
// Purpose: Shows user profile summary + task statistics.

import { useState, useEffect } from 'react';
import axiosInstance from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalTasks: 0, completedTasks: 0, pendingTasks: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await axiosInstance.get('/tasks/stats');
        setStats(data);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="dashboard-page">
      <h2>Welcome back, {user?.name} 👋</h2>
      <p className="dashboard-email">{user?.email}</p>

      {loading ? (
        <p>Loading stats...</p>
      ) : (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>{stats.totalTasks}</h3>
            <p>Total Tasks</p>
          </div>
          <div className="stat-card stat-completed">
            <h3>{stats.completedTasks}</h3>
            <p>Completed</p>
          </div>
          <div className="stat-card stat-pending">
            <h3>{stats.pendingTasks}</h3>
            <p>Pending</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
