import { UserPlus, Waves } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiError } from '../services/api.js';
import { useAuth } from '../services/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', username: '', email: '', password: '' });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(apiError(err));
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-art">
        <Waves size={42} />
        <h1>Start a room, spark a thread.</h1>
        <p>Register once, then create discussions, comment, vote, and chat live.</p>
      </div>
      <form className="auth-card" onSubmit={handleSubmit}>
        <p className="eyebrow">Join PulseForum</p>
        <h2>Create account</h2>
        {error && <div className="alert">{error}</div>}
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <label>Username</label>
        <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
        <label>Email</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <label>Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="primary-button">
          <UserPlus size={18} /> Register
        </button>
        <span>
          Already registered? <Link to="/login">Login</Link>
        </span>
      </form>
    </section>
  );
}

