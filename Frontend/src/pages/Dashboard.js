import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState({});
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      const res = await fetch('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUser(data);
      if (data.role === 'candidate') {
        const recRes = await fetch(`http://localhost:5000/api/users/recommendations/${data._id}`);
        const recData = await recRes.json();
        setRecommendations(Array.isArray(recData) ? recData : []);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10 animate-fade-in">
      <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-lg animate-slide-down">Dashboard</h1>
      <p className="mb-6 text-lg text-textsecondary">Welcome, <span className="font-semibold text-accent">{user.name}</span>!</p>
      {user.role === 'candidate' ? (
        <div>
          <div className="flex space-x-6 mb-8">
            <Link to="/jobs" className="bg-gradient-to-r from-primary to-secondary text-textprimary px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-200">Browse Jobs</Link>
            <Link to="/applications" className="bg-gradient-to-r from-accent to-tertiary text-primary px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-200">My Applications</Link>
          </div>
          <h2 className="text-2xl font-bold mt-8 mb-4 text-primary">Recommended Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map(job => (
              <div key={job._id} className="bg-surface p-6 rounded-xl shadow-xl hover:shadow-2xl transition-shadow duration-200 border border-border animate-pop">
                <h3 className="text-xl font-semibold mb-2 text-accent">{job.title}</h3>
                <p className="mb-1 text-textsecondary">{job.company}</p>
                <Link to={`/jobs/${job._id}`} className="text-primary hover:text-accent font-medium transition-colors duration-200">View Details</Link>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex space-x-6">
          <Link to="/jobs" className="bg-gradient-to-r from-primary to-secondary text-textprimary px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-200">Post a Job</Link>
          <Link to="/applications" className="bg-gradient-to-r from-accent to-tertiary text-primary px-6 py-2 rounded-full shadow-lg hover:scale-105 transition-all duration-200">Manage Applications</Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;