import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  isBlocked?: boolean;
  createdAt: string;
}

const AdminUsers: React.FC = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'candidate' | 'employer'>('all');
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!user.role || user.role !== 'admin') {
      navigate('/');
      return;
    }

    fetchUsers();
  }, [token, user, navigate, filter]);

  const fetchUsers = async () => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const url =
        filter === 'all'
          ? `${apiUrl}/admin/users`
          : `${apiUrl}/admin/users?role=${filter}`;

      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleBlockUser = async (userId: string, isBlocked: boolean) => {
    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(
        `${apiUrl}/admin/users/${userId}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ isBlocked: !isBlocked }),
        }
      );

      if (response.ok) {
        fetchUsers();
        alert(isBlocked ? 'User unblocked' : 'User blocked');
      }
    } catch (error) {
      console.error('Error toggling user block:', error);
    }
  };

  const deleteUser = async (userId: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';
      const response = await fetch(
        `${apiUrl}/admin/users/${userId}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.ok) {
        fetchUsers();
        alert('User deleted successfully');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
    }
  };

  if (loading) {
    return <div className="text-center p-8">Loading users...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#181820] p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Manage Users
        </h1>

        {/* Filter */}
        <div className="flex gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'all'
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            All Users ({users.length})
          </button>
          <button
            onClick={() => setFilter('candidate')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'candidate'
                ? 'bg-blue-600 text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            Candidates ({users.filter(u => u.role === 'candidate').length})
          </button>
          <button
            onClick={() => setFilter('employer')}
            className={`px-6 py-2 rounded-lg transition ${
              filter === 'employer'
                ? 'bg-green-600 text-white'
                : 'bg-white dark:bg-[#232336] text-gray-900 dark:text-white'
            }`}
          >
            Employers ({users.filter(u => u.role === 'employer').length})
          </button>
        </div>
      </div>

      {/* Users Table */}
      {users.length > 0 ? (
        <div className="bg-white dark:bg-[#232336] rounded-lg shadow-lg overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 dark:bg-[#353553] border-b dark:border-[#44446e]">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Joined
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 dark:text-white">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u._id}
                  className="border-b dark:border-[#44446e] hover:bg-gray-50 dark:hover:bg-[#2a2a4d] transition"
                >
                  <td className="px-6 py-4 text-gray-900 dark:text-white">
                    {u.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
                    {u.email}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        u.role === 'candidate'
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100'
                          : u.role === 'employer'
                          ? 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100'
                          : 'bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-100'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        u.isBlocked
                          ? 'bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100'
                          : 'bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100'
                      }`}
                    >
                      {u.isBlocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-600 dark:text-gray-400 text-sm">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleBlockUser(u._id, u.isBlocked || false)}
                        className={`px-3 py-1 rounded text-xs font-semibold transition ${
                          u.isBlocked
                            ? 'bg-green-600 hover:bg-green-700 text-white'
                            : 'bg-yellow-600 hover:bg-yellow-700 text-white'
                        }`}
                      >
                        {u.isBlocked ? 'Unblock' : 'Block'}
                      </button>
                      <button
                        onClick={() => deleteUser(u._id)}
                        className="px-3 py-1 rounded text-xs font-semibold bg-red-600 hover:bg-red-700 text-white transition"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="text-center py-12 bg-white dark:bg-[#232336] rounded-lg">
          <p className="text-gray-600 dark:text-gray-400">No users found</p>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;