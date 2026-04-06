import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'candidate' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    if (res.ok) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-surface p-6 rounded shadow-lg">
      <h2 className="text-2xl mb-4 text-gray-900 dark:text-white">Register</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 mb-4 bg-gray-50 dark:bg-darkbg text-gray-900 dark:text-white border border-gray-300 dark:border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 mb-4 bg-gray-50 dark:bg-darkbg text-gray-900 dark:text-white border border-gray-300 dark:border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 mb-4 bg-gray-50 dark:bg-darkbg text-gray-900 dark:text-white border border-gray-300 dark:border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />
        <select
          className="w-full p-2 mb-4 bg-gray-50 dark:bg-darkbg text-gray-900 dark:text-white border border-gray-300 dark:border-border rounded focus:outline-none focus:ring-2 focus:ring-primary"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="candidate">Candidate</option>
          <option value="employer">Employer</option>
        </select>
        <button type="submit" className="w-full bg-primary text-textprimary p-2 rounded hover:bg-focus transition">Register</button>
      </form>
    </div>
  );
};

export default Register;