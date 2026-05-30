import { Send } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, apiError } from '../services/api.js';

export default function CreateDiscussion() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', body: '', tags: 'mern, socket.io' });
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      const { data } = await api.post('/discussions', {
        title: form.title,
        body: form.body,
        tags: form.tags.split(',').map((tag) => tag.trim())
      });
      navigate(`/discussions/${data._id}`);
    } catch (err) {
      setError(apiError(err));
    }
  }

  return (
    <section className="compose-panel">
      <p className="eyebrow">Create Discussion</p>
      <h2>Ask something the community can build around.</h2>
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label>Title</label>
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="How do I connect Socket.IO with React?" />
        <label>Details</label>
        <textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} placeholder="Explain what you tried, expected output, and where you are stuck." />
        <label>Tags</label>
        <input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
        <button className="primary-button">
          <Send size={18} /> Publish thread
        </button>
      </form>
    </section>
  );
}

