import { LogIn, Waves } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiError } from '../services/api.js';
import { useAuth } from '../services/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'aarav@example.com', password: 'password123' });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(apiError(err));
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <Waves size={42} />
        <h1>PulseForum</h1>
        <p>Forum threads, real-time rooms, notifications, and proof-ready MERN architecture.</p>
      </div>
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Welcome back</p>
        <h2>Login to your community</h2>
        {error && <div className="alert">{error}</div>}
        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="primary-button">
          <LogIn size={18} /> Login
        </button>
        <span>
          New here? <Link to="/register">Create account</Link>
        </span>
      </form>
    </section>
  );
}

