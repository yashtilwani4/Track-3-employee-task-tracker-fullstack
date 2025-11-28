import { useState, useEffect } from 'react';
import { getDashboard } from '../services/api';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const response = await getDashboard();
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats?.totalTasks || 0,
      icon: '📋',
      color: 'bg-blue-500',
    },
    {
      title: 'Pending',
      value: stats?.pendingTasks || 0,
      icon: '⏳',
      color: 'bg-yellow-500',
    },
    {
      title: 'In Progress',
      value: stats?.inProgressTasks || 0,
      icon: '🔄',
      color: 'bg-purple-500',
    },
    {
      title: 'Completed',
      value: stats?.completedTasks || 0,
      icon: '✅',
      color: 'bg-green-500',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Overview of your task management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div
            key={stat.title}
            className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Completion Rate */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Completion Rate</h3>
          <div className="flex items-center">
            <div className="flex-1">
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-500 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${stats?.completionPercentage || 0}%` }}
                ></div>
              </div>
            </div>
            <span className="ml-4 text-2xl font-bold text-gray-900">
              {stats?.completionPercentage || 0}%
            </span>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {stats?.completedTasks} of {stats?.totalTasks} tasks completed
          </p>
        </div>

        {/* Team Size */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Team Overview</h3>
          <div className="flex items-center">
            <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center text-3xl">
              👥
            </div>
            <div className="ml-4">
              <p className="text-3xl font-bold text-gray-900">{stats?.totalEmployees || 0}</p>
              <p className="text-sm text-gray-600">Total Employees</p>
            </div>
          </div>
        </div>
      </div>

      {/* Task Status Breakdown */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Task Status Breakdown</h3>
        <div className="space-y-4">
          {Object.entries(stats?.tasksByStatus || {}).map(([status, count]) => {
            const total = stats?.totalTasks || 1;
            const percentage = ((count / total) * 100).toFixed(1);
            const colors = {
              Pending: 'bg-yellow-500',
              InProgress: 'bg-purple-500',
              Completed: 'bg-green-500',
            };

            return (
              <div key={status}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-gray-700">{status}</span>
                  <span className="text-gray-600">
                    {count} ({percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`${colors[status]} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
