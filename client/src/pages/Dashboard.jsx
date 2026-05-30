import { RefreshCcw, Search, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import DiscussionCard from '../components/DiscussionCard.jsx';
import { api, apiError } from '../services/api.js';

export default function Dashboard() {
  const [discussions, setDiscussions] = useState([]);
  const [stats, setStats] = useState(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('new');
  const [error, setError] = useState('');

  async function load() {
    setError('');
    try {
      const [discussionRes, statsRes] = await Promise.all([
        api.get(`/discussions?q=${encodeURIComponent(query)}&sort=${sort}`),
        api.get('/discussions/stats/summary')
      ]);
      setDiscussions(discussionRes.data);
      setStats(statsRes.data);
    } catch (err) {
      setError(apiError(err));
    }
  }

  useEffect(() => {
    load();
  }, [sort]);

  return (
    <section className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <span>Threads</span>
          <strong>{stats?.discussions ?? '-'}</strong>
        </div>
        <div className="stat-card">
          <span>Comments</span>
          <strong>{stats?.comments ?? '-'}</strong>
        </div>
        <div className="stat-card hot">
          <TrendingUp size={18} />
          <span>Top tag</span>
          <strong>#{stats?.tags?.[0]?._id || 'mern'}</strong>
        </div>
      </div>

      <div className="tool-row">
        <div className="searchbox">
          <Search size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && load()} placeholder="Search threads, tags, questions" />
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="new">Newest</option>
          <option value="top">Top voted</option>
          <option value="active">Recently active</option>
        </select>
        <button className="ghost-button compact" onClick={load}>
          <RefreshCcw size={17} /> Refresh
        </button>
      </div>

      {error && <div className="alert">{error}</div>}
      <div className="discussion-stack">
        {discussions.map((discussion) => (
          <DiscussionCard key={discussion._id} discussion={discussion} />
        ))}
      </div>
    </section>
  );
}

