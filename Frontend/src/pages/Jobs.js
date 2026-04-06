import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const fetchJobs = async () => {
      const res = await fetch('http://localhost:5000/api/jobs');
      const data = await res.json();
      setJobs(data);
    };
    fetchJobs();
  }, []);

  return (
    <div className="max-w-6xl mx-auto mt-10 animate-fade-in">
      <h1 className="text-4xl font-extrabold mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-lg animate-slide-down">Jobs</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {jobs.map(job => (
          <div key={job._id} className="bg-surface p-6 rounded-2xl shadow-xl hover:shadow-2xl border border-border transition-shadow duration-200 animate-pop flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2 text-accent">{job.title}</h2>
              <p className="text-textsecondary mb-1">{job.company}</p>
              <p className="mb-2">{job.location}</p>
            </div>
            <Link to={`/jobs/${job._id}`} className="mt-4 inline-block bg-gradient-to-r from-primary to-secondary text-textprimary px-5 py-2 rounded-full font-medium shadow hover:scale-105 transition-all duration-200">View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Jobs;