import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const JobDetail = () => {
  const { id } = useParams();
  const [job, setJob] = useState({});
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchJob = async () => {
      const res = await fetch(`http://localhost:5000/api/jobs/${id}`);
      const data = await res.json();
      setJob(data);
    };
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    const res = await fetch('http://localhost:5000/api/applications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ jobId: id }),
    });
    const data = await res.json();
    alert(data.message || 'Applied successfully');
  };

  return (
    <div className="bg-surface p-6 rounded">
      <h1 className="text-3xl mb-4">{job.title}</h1>
      <p className="text-textsecondary mb-2">{job.company}</p>
      <p className="mb-2">{job.location}</p>
      <p className="mb-4">{job.description}</p>
      <p className="mb-2"><strong>Requirements:</strong> {job.requirements?.join(', ')}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      {user.role === 'candidate' && token && (
        <button onClick={handleApply} className="mt-4 bg-primary text-textprimary px-4 py-2 rounded hover:bg-focus">Apply</button>
      )}
    </div>
  );
};

export default JobDetail;