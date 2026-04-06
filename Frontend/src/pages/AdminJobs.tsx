import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface Job {
  _id: string;
  jobTitle: string;
  companyName: string;
  location: string;
  employerId: string;
  createdAt: string;
}

const AdminJobs: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!user.role || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchJobs();
  }, [token, user, navigate]);

  const fetchJobs = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(
        `${apiUrl}/admin/jobs`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setJobs(data);
      }
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (jobId: string) => {
    if (!window.confirm('Are you sure you want to delete this job? All associated applications will also be deleted.')) return;

    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(
        `${apiUrl}/admin/jobs/${jobId}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.ok) {
        fetchJobs();
        alert('Job deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting job:', error);
    }
  };

  const filteredJobs = jobs.filter((job) =>
    job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="text-center p-8">Loading jobs...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#181820] p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Manage Jobs
        </h1>

        {/* Search */}
        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search by job title, company, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-6 py-2 rounded-lg bg-white dark:bg-[#232336] text-gray-900 dark:text-white border border-gray-300 dark:border-[#44446e] focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="px-6 py-2 rounded-lg bg-white dark:bg-[#232336] text-gray-900 dark:text-white font-semibold">
            Total: {filteredJobs.length}
          </div>
        </div>
      </div>

      {/* Jobs Table */}
      {filteredJobs.length > 0 ? (
        <div className="bg-white dark:bg-[#232336] rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-[#353553] border-b dark:border-[#44446e]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Job Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Company
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Posted On
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr
                  key={job._id}
                  className="border-b dark:border-[#44446e] hover:bg-gray-50 dark:hover:bg-[#2a2a4d] transition"
                >
                  <td className="px-6 py-4 text-gray-900 dark:text-white font-medium">
                    {job.jobTitle}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {job.companyName}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {job.location}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {new Date(job.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => deleteJob(job._id)}
                      className="px-4 py-2 rounded text-sm font-semibold bg-red-600 hover:bg-red-700 text-white transition"
                    >
                      Delete Job
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-[#232336] rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">
            {jobs.length === 0 ? 'No jobs found' : 'No jobs match your search'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AdminJobs;