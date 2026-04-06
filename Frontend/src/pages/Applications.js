import React, { useEffect, useState } from 'react';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchApplications = async () => {
      let url = 'http://localhost:5000/api/applications/candidate';
      if (user.role === 'employer') {
        // For employer, need to fetch for their jobs, but for simplicity, assume they view all
        // In real app, would need to select a job
        return;
      }
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setApplications(data);
    };
    if (user.role === 'candidate') fetchApplications();
  }, [token, user.role]);

  return (
    <div>
      <h1 className="text-3xl mb-4">Applications</h1>
      <div className="space-y-4">
        {applications.map(app => (
          <div key={app._id} className="bg-surface p-4 rounded">
            <h2 className="text-xl">{app.job.title}</h2>
            <p>Status: {app.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;