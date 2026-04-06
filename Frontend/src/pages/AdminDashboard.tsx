import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface AdminDashboardStats {
  totalUsers: number;
  totalCandidates: number;
  totalEmployers: number;
  totalJobs: number;
  totalApplications: number;
  acceptedApplications: number;
  blockedUsers: number;
  activeUsers: number;
  applicationSuccessRate: string;
}

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState<AdminDashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    // Redirect if not admin
    if (!user.role || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
        const response = await fetch(
          `${apiUrl}/admin/statistics`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setStats(data);
        } else {
          console.error('Failed to fetch statistics');
        }
      } catch (error) {
        console.error('Error fetching statistics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [token, user, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#181820] p-8">
      <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
        Admin Dashboard
      </h1>

      {/* Statistics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Users */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">
            Total Users
          </h3>
          <p className="text-3xl font-bold text-primary dark:text-accent mt-2">
            {stats?.totalUsers}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {stats?.activeUsers} active
          </p>
        </div>

        {/* Candidates */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">
            Candidates
          </h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats?.totalCandidates}
          </p>
          <p className="text-xs text-gray-500 mt-2">Job seekers</p>
        </div>

        {/* Employers */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">
            Employers
          </h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats?.totalEmployers}
          </p>
          <p className="text-xs text-gray-500 mt-2">Posting jobs</p>
        </div>

        {/* Blocked Users */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold">
            Blocked Users
          </h3>
          <p className="text-3xl font-bold text-red-600 mt-2">
            {stats?.blockedUsers}
          </p>
          <p className="text-xs text-gray-500 mt-2">Inactive accounts</p>
        </div>
      </div>

      {/* Jobs and Applications */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
        {/* Jobs */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Job Listings
          </h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-4xl font-bold text-primary dark:text-accent">
                {stats?.totalJobs}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Active job postings
              </p>
            </div>
            <button
              onClick={() => navigate('/admin/jobs')}
              className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
            >
              Manage
            </button>
          </div>
        </div>

        {/* Applications */}
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Applications
          </h3>
          <div className="flex justify-between items-center">
            <div>
              <p className="text-4xl font-bold text-green-600">
                {stats?.totalApplications}
              </p>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {stats?.acceptedApplications} accepted (
                {stats?.applicationSuccessRate}%)
              </p>
            </div>
            <button
              onClick={() => navigate('/admin/applications')}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition"
            >
              Manage
            </button>
          </div>
        </div>
      </div>

      {/* Management Links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
             onClick={() => navigate('/admin/users')}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            👥 Users
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Manage all platform users, block/unblock accounts
          </p>
        </div>

        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
             onClick={() => navigate('/admin/jobs')}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            💼 Jobs
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Review and manage job listings across the platform
          </p>
        </div>

        <div className="bg-white dark:bg-[#232336] p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer"
             onClick={() => navigate('/admin/applications')}>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            📋 Applications
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            Monitor all job applications and their status
          </p>
        </div>
      </div>

      {/* API Documentation Link */}
      <div className="mt-12 bg-blue-50 dark:bg-[#2a2a4d] p-6 rounded-lg border border-blue-200 dark:border-[#353553]">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          📚 API Documentation
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Complete Swagger API documentation is available for developers
        </p>
        <a
          href="http://localhost:5000/api-docs"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          View API Docs →
        </a>
      </div>
    </div>
  );
};

export default AdminDashboard;