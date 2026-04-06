import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:5000/api/auth/login', {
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
      <h2 className="text-2xl mb-4 text-gray-900 dark:text-white">Login</h2>
      <form onSubmit={handleSubmit}>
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
        <button type="submit" className="w-full bg-primary text-textprimary p-2 rounded hover:bg-focus transition">Login</button>
      </form>
    </div>
  );
};

export default Login;