import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Application {
  _id: string;
  candidateId: string;
  jobId: string;
  jobTitle: string;
  candidateName: string;
  status: string;
  appliedAt: string;
}

const AdminApplications: React.FC = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!user.role || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchApplications();
  }, [token, user, navigate, filter]);

  const fetchApplications = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const url =
        filter === 'all'
          ? `${apiUrl}/admin/applications`
          : `${apiUrl}/admin/applications?status=${filter}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setApplications(data);
      }
    } catch (error) {
      console.error('Error fetching applications:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-900 dark:text-yellow-100';
      case 'accepted':
        return 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100';
      case 'rejected':
        return 'bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100';
      default:
        return 'bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100';
    }
  };

  if (loading) {
    return <div className="text-center p-8">Loading applications...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#181820] p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Manage Applications
        </h1>

        {/* Filter */}
        <div className="flex gap-4 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            All ({applications.length})
          </button>
          <button
            onClick={() => setFilter('pending')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'pending'
                ? 'bg-yellow-600 text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            Pending ({applications.filter(a => a.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('accepted')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'accepted'
                ? 'bg-green-600 text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            Accepted ({applications.filter(a => a.status === 'accepted').length})
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'rejected'
                ? 'bg-red-600 text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            Rejected ({applications.filter(a => a.status === 'rejected').length})
          </button>
        </div>
      </div>

      {/* Applications Table */}
      {applications.length > 0 ? (
        <div className="bg-white dark:bg-[#232336] rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-[#353553] border-b dark:border-[#44446e]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Candidate
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Job Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Applied On
                </th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr
                  key={app._id}
                  className="border-b dark:border-[#44446e] hover:bg-gray-50 dark:hover:bg-[#2a2a4d] transition"
                >
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">
                    {app.candidateName}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {app.jobTitle}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
                        app.status
                      )}`}
                    >
                      {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {new Date(app.appliedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-[#232336] rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No applications found</p>
        </div>
      )}
    </div>
  );
};

export default AdminApplications;